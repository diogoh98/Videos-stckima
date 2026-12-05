#!/usr/bin/env python3
"""Verifica animação, áudio e legenda; não é teste do Code Engine B."""
import argparse,json,subprocess,tempfile,time
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('output',type=Path);a=p.parse_args();out=a.output.resolve()
if out.exists():raise FileExistsError(out)
out.parent.mkdir(parents=True,exist_ok=True);start=time.monotonic()
with tempfile.TemporaryDirectory() as work:
 Path(work,'legenda.srt').write_text('1\n00:00:00,000 --> 00:00:05,000\nTeste de animação e legenda.\n\n2\n00:00:05,000 --> 00:00:10,000\nÁudio sintético para verificação técnica.\n',encoding='utf8')
 cmd=['ffmpeg','-v','error','-f','lavfi','-i','color=c=0x17243a:s=640x360:r=30:d=10','-f','lavfi','-i','color=c=orange:s=100x80:r=30:d=10','-f','lavfi','-i','sine=frequency=440:sample_rate=48000:duration=10','-filter_complex',"[0:v][1:v]overlay=x='mod(t*80,540)':y=140,subtitles=legenda.srt[v]",'-map','[v]','-map','2:a','-c:v','libx264','-pix_fmt','yuv420p','-c:a','aac','-shortest',str(out)]
 subprocess.run(cmd,cwd=work,check=True)
 meta=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(out)],capture_output=True,text=True,check=True).stdout)
 subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(out),'-f','null','-'],check=True)
print(json.dumps({'output':str(out),'duration':meta['format']['duration'],'bytes':out.stat().st_size,'elapsed_seconds':round(time.monotonic()-start,3),'decode':'passed','review':'not_performed'},ensure_ascii=False))
