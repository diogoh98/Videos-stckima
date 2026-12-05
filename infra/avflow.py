#!/usr/bin/env python3
"""Local, additive utilities for audiovisual projects. Does not replace the renderer."""
import argparse
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parent
DATA = ROOT / 'data'
SKILL = Path(os.environ.get('STICKMAN_SKILL', ROOT.parent/'.agents/skills/directing-stickman-videos'))
EXTS = {'.png',' .jpg'.strip(),'.jpeg','.webp','.svg','.wav','.mp3','.m4a','.ogg','.flac','.mp4','.srt','.vtt','.json'}

def stamp(): return dt.datetime.now(dt.timezone.utc).isoformat()
def digest(path):
 h=hashlib.sha256()
 with Path(path).open('rb') as f:
  for b in iter(lambda:f.read(1024*1024),b''):h.update(b)
 return h.hexdigest()
def canonical(obj): return json.dumps(obj,ensure_ascii=False,sort_keys=True,separators=(',',':'))
def atomic(path, content):
 path=Path(path);path.parent.mkdir(parents=True,exist_ok=True)
 fd,tmp=tempfile.mkstemp(dir=path.parent,prefix='.tmp-',suffix='.json')
 try:
  with os.fdopen(fd,'w',encoding='utf-8') as f:f.write(content)
  os.replace(tmp,path)
 finally:
  if os.path.exists(tmp):os.unlink(tmp)
def db():
 DATA.mkdir(parents=True,exist_ok=True)
 c=sqlite3.connect(DATA/'catalog.sqlite3')
 c.execute('CREATE TABLE IF NOT EXISTS files(path TEXT PRIMARY KEY, name TEXT NOT NULL, ext TEXT NOT NULL, size INTEGER NOT NULL, mtime_ns INTEGER NOT NULL, sha256 TEXT NOT NULL, scanned TEXT NOT NULL)')
 c.execute('CREATE INDEX IF NOT EXISTS files_name ON files(name)')
 return c
def event(action,**values):
 DATA.mkdir(parents=True,exist_ok=True)
 with (DATA/'events.jsonl').open('a',encoding='utf-8') as f:f.write(canonical({'time':stamp(),'action':action,**values})+'\n')
def cache_key(kind,source_hash,params):
 return hashlib.sha256(canonical({'schema':1,'kind':kind,'source_sha256':source_hash,'parameters':params}).encode()).hexdigest()
def store(kind,source,params):
 source=Path(source).resolve(strict=True)
 if not source.is_file():raise ValueError('Fonte deve ser arquivo')
 h=digest(source);key=cache_key(kind,h,params);folder=DATA/'objects'/key[:2]/key;target=folder/'content';meta=folder/'metadata.json'
 folder.mkdir(parents=True,exist_ok=True)
 if target.exists() and digest(target)!=h:raise ValueError('Objeto existente corrompido; não foi sobrescrito')
 hit=target.exists()
 if not hit:
  fd,tmp=tempfile.mkstemp(dir=folder,prefix='.part-');os.close(fd)
  try:
   shutil.copyfile(source,tmp)
   if digest(tmp)!=h:raise ValueError('Fonte mudou durante a cópia')
   os.replace(tmp,target)
  finally:
   if os.path.exists(tmp):os.unlink(tmp)
 atomic(meta,canonical({'schema':1,'kind':kind,'source_sha256':h,'parameters':params,'name':source.name,'created':stamp()}))
 event('cache_put',kind=kind,key=key,hit=hit,bytes=source.stat().st_size)
 return {'key':key,'hit':hit,'sha256':h,'path':str(target)}
def retrieve(key,output):
 if len(key)!=64 or any(c not in '0123456789abcdef' for c in key):raise ValueError('Chave inválida')
 folder=DATA/'objects'/key[:2]/key;meta=json.loads((folder/'metadata.json').read_text(encoding='utf-8'));src=folder/'content'
 if cache_key(meta['kind'],meta['source_sha256'],meta['parameters'])!=key or digest(src)!=meta['source_sha256']:raise ValueError('Cache corrompido')
 output=Path(output)
 if output.exists():raise FileExistsError('Destino já existe')
 output.parent.mkdir(parents=True,exist_ok=True)
 with output.open('xb') as out,src.open('rb') as f:shutil.copyfileobj(f,out)
 event('cache_get',key=key,hit=True,bytes=src.stat().st_size)
 return {'key':key,'path':str(output.resolve()),'verified':True}
def scan(directory):
 root=Path(directory).resolve(strict=True);c=db();scanned=0;hashed=0
 if not root.is_dir():raise ValueError('Diretório necessário')
 for f in root.rglob('*'):
  if not f.is_file() or f.suffix.lower() not in EXTS:continue
  try:
   stat=f.stat();name=str(f.resolve());old=c.execute('SELECT size,mtime_ns,sha256 FROM files WHERE path=?',(name,)).fetchone()
   h=old[2] if old and old[:2]==(stat.st_size,stat.st_mtime_ns) else digest(f)
   hashed+=not(old and old[:2]==(stat.st_size,stat.st_mtime_ns));scanned+=1
   c.execute('INSERT OR REPLACE INTO files VALUES(?,?,?,?,?,?,?)',(name,f.name,f.suffix.lower(),stat.st_size,stat.st_mtime_ns,h,stamp()))
  except (OSError,PermissionError):continue
 c.commit();c.close();event('catalog',root=str(root),files=scanned,hashed=hashed)
 return {'root':str(root),'files':scanned,'hashed':hashed,'unchanged':scanned-hashed}
def find(query,limit):
 c=db();rows=c.execute('SELECT path,size,sha256 FROM files WHERE lower(name) LIKE ? ORDER BY name LIMIT ?',('%'+query.lower()+'%',limit)).fetchall();c.close()
 return [{'path':p,'bytes':n,'sha256':h,'exists':Path(p).is_file()} for p,n,h in rows]
def find_components(query):
 items=json.loads((ROOT/'components.json').read_text(encoding='utf-8'))['components']
 found=[]
 for item in items:
  if query.lower() in canonical(item).lower():
   row=dict(item)
   if row.get('path'):row['installed_path']=str(SKILL/row['path']);row['exists']=(SKILL/row['path']).is_file()
   found.append(row)
 return found
def check(project):
 project=Path(project).resolve(strict=True);d=json.loads(project.read_text(encoding='utf-8-sig'));issues=[];shots=d.get('shots',[]);caps=d.get('captions',[]);last=0
 for i,s in enumerate(shots):
  start=s.get('start');end=s.get('end')
  if not isinstance(start,(int,float)) or not isinstance(end,(int,float)) or end<=start:issues.append({'type':'invalid_shot','index':i});continue
  if abs(start-last)>.002:issues.append({'type':'gap_or_overlap','index':i,'previous_end':last,'start':start})
  last=end
  def layers(items):
   for l in items:
    path=l.get('path')
    if l.get('type')=='image' and path and not path.startswith('@') and not (project.parent/Path(path)).exists():issues.append({'type':'missing_image','index':i,'path':path})
    yield from layers(l.get('children',[]))
   yield None
  list(layers(s.get('layers',[])))
 prev_end=0
 for i,c in enumerate(caps):
  start,end=c.get('start',0),c.get('end',0)
  if not isinstance(start,(int,float)) or not isinstance(end,(int,float)) or start<0 or end<=start:issues.append({'type':'invalid_caption','index':i});continue
  if start<prev_end-.002:issues.append({'type':'overlapping_captions','index':i})
  if end>last+.04:issues.append({'type':'caption_after_timeline','index':i,'end':end,'timeline_end':last})
  prev_end=end
 for track in ['music','ambience','dialogue','sfx']:
  value=d.get(track,[]);items=value if isinstance(value,list) else [value]
  for item in items:
   if isinstance(item,dict) and item.get('path') and not (project.parent/Path(item['path'])).is_file():issues.append({'type':'missing_audio','track':track,'path':item['path']})
 voice=d.get('voice',{}).get('path');vp=(project.parent/voice) if voice else None
 if not vp or not vp.is_file():issues.append({'type':'missing_voice','path':voice})
 elif shutil.which('ffprobe'):
  z=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(vp)],capture_output=True,text=True)
  if z.returncode==0:
   duration=float(z.stdout.strip())+float(d.get('voice',{}).get('lead',0))+float(d.get('voice',{}).get('tail',0))
   if last+0.04<duration:issues.append({'type':'incomplete_timeline','end':last,'voice_end':round(duration,3)})
 return {'status':'technical_only','creative_review':'not_checked','project':str(project),'style':d.get('style'),'shots':len(shots),'captions':len(caps),'last_end':last,'issues':issues}
def checkpoint(project,phase,note):
 project=Path(project).resolve(strict=True);out=project.parent/'.avflow'/'checkpoint.json'
 value={'schema':1,'project':str(project),'project_sha256':digest(project),'phase':phase,'note':note,'updated':stamp(),'approval':'not_inferred'}
 atomic(out,json.dumps(value,ensure_ascii=False,indent=2));event('checkpoint',project=str(project),phase=phase)
 return {'path':str(out),'project_sha256':value['project_sha256']}
def resume(project):
 project=Path(project).resolve(strict=True);file=project.parent/'.avflow'/'checkpoint.json'
 state=json.loads(file.read_text(encoding='utf-8'));current=digest(project)
 return {'project':str(project),'checkpoint':str(file),'phase':state['phase'],'recorded_sha256':state['project_sha256'],'current_sha256':current,'project_unchanged':state['project_sha256']==current,'note':state['note'],'approval':'not_inferred','next':'Verify media, creative state and official checkpoint before resuming.'}
def media_check(source):
 source=Path(source).resolve(strict=True)
 if not shutil.which('ffprobe') or not shutil.which('ffmpeg'):raise FileNotFoundError('FFmpeg e FFprobe precisam estar no PATH')
 DATA.mkdir(parents=True,exist_ok=True);logs=DATA/'logs';logs.mkdir(exist_ok=True)
 name=dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')+'-media.log';log=logs/name;start=time.perf_counter()
 probe=subprocess.run(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(source)],capture_output=True,text=True,encoding='utf-8',errors='replace')
 with log.open('w',encoding='utf-8') as f:
  f.write('FFPROBE\n'+probe.stdout+'\n'+probe.stderr+'\nFFMPEG FULL DECODE\n');f.flush()
  decode=subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(source),'-f','null','-'],stdout=f,stderr=subprocess.STDOUT)
 seconds=round(time.perf_counter()-start,3);event('media_check',path=str(source),seconds=seconds,probe_exit=probe.returncode,decode_exit=decode.returncode,log=str(log))
 info=json.loads(probe.stdout) if probe.returncode==0 else {}
 return {'path':str(source),'sha256':digest(source),'duration':info.get('format',{}).get('duration'),'streams':[{k:s.get(k) for k in ('codec_type','codec_name','width','height','sample_rate')} for s in info.get('streams',[])],'probe_exit':probe.returncode,'decode_exit':decode.returncode,'seconds':seconds,'log':str(log),'creative_review':'not_checked','auditory_review':'not_checked'}
def official(command,args):
 script=SKILL/'scripts/autopilot.mjs'
 if not script.is_file():raise FileNotFoundError('Skill oficial não encontrada: '+str(script))
 DATA.mkdir(parents=True,exist_ok=True);logs=DATA/'logs';logs.mkdir(exist_ok=True)
 name=dt.datetime.now(dt.timezone.utc).strftime('%Y%m%dT%H%M%S%fZ')+'-'+command+'.log';log=logs/name
 start=time.perf_counter()
 with log.open('w',encoding='utf-8',errors='replace') as f:
  proc=subprocess.run(['node',str(script),command,*args],stdout=f,stderr=subprocess.STDOUT,text=True)
 elapsed=round(time.perf_counter()-start,3);event('official',command=command,seconds=elapsed,exit_code=proc.returncode,log=str(log))
 tail=log.read_text(encoding='utf-8',errors='replace')[-1500:] if proc.returncode else ''
 return {'command':command,'exit_code':proc.returncode,'seconds':elapsed,'log':str(log),'error_tail':tail,'review':'not_inferred'}
def main():
 ap=argparse.ArgumentParser(description='Utilidades locais que preservam o fluxo oficial.');sub=ap.add_subparsers(dest='cmd',required=True)
 x=sub.add_parser('index');x.add_argument('directory')
 x=sub.add_parser('find');x.add_argument('query');x.add_argument('--limit',type=int,default=20)
 x=sub.add_parser('components');x.add_argument('query',nargs='?',default='')
 x=sub.add_parser('put');x.add_argument('kind');x.add_argument('source');x.add_argument('--params',default='{}')
 x=sub.add_parser('get');x.add_argument('key');x.add_argument('output')
 x=sub.add_parser('check');x.add_argument('project');x.add_argument('--report')
 x=sub.add_parser('checkpoint');x.add_argument('project');x.add_argument('--phase',required=True);x.add_argument('--note',default='')
 x=sub.add_parser('resume');x.add_argument('project')
 x=sub.add_parser('media');x.add_argument('source')
 x=sub.add_parser('official');x.add_argument('command',choices=['workflow','doctor','probe','validate','preview','approve','render','accept-picture','accept-text','accept-visual']);x.add_argument('args',nargs=argparse.REMAINDER)
 x=sub.add_parser('profile');x.add_argument('name',nargs='?',default='default')
 args=ap.parse_args()
 try:
  if args.cmd=='index':result=scan(args.directory)
  elif args.cmd=='find':result=find(args.query,args.limit)
  elif args.cmd=='components':result=find_components(args.query)
  elif args.cmd=='put':result=store(args.kind,args.source,json.loads(args.params))
  elif args.cmd=='get':result=retrieve(args.key,args.output)
  elif args.cmd=='check':
   result=check(args.project)
   if args.report:atomic(args.report,json.dumps(result,ensure_ascii=False,indent=2))
  elif args.cmd=='checkpoint':result=checkpoint(args.project,args.phase,args.note)
  elif args.cmd=='resume':result=resume(args.project)
  elif args.cmd=='media':result=media_check(args.source)
  elif args.cmd=='official':
   rest=args.args[1:] if args.args[:1]==['--'] else args.args;result=official(args.command,rest)
  else:
   profiles=json.loads((ROOT/'profiles.json').read_text(encoding='utf-8'));result=profiles[args.name]
  print(json.dumps(result,ensure_ascii=False,separators=(',',':')))
  if args.cmd=='official' and result['exit_code']:return result['exit_code']
  if args.cmd=='media' and (result['probe_exit'] or result['decode_exit']):return 2
  if args.cmd=='check' and result['issues']:return 2
  return 0
 except (OSError,ValueError,KeyError,json.JSONDecodeError) as e:
  print(json.dumps({'error':str(e)},ensure_ascii=False),file=sys.stderr);return 1
if __name__=='__main__':sys.exit(main())
