import argparse,json,os,platform,subprocess,time,shutil,sys
from pathlib import Path
R=Path(__file__).resolve().parents[1];T=R/'templates/lucas-remotion'
def run(name,argv,cwd=R):
 start=time.monotonic();log=R/'reports'/(name+'.log')
 with log.open('w',encoding='utf8') as f:
  result=subprocess.run(list(map(str,argv)),cwd=cwd,stdout=f,stderr=subprocess.STDOUT)
 return dict(exit_code=result.returncode,seconds=round(time.monotonic()-start,3),log=str(log.relative_to(R)))
def main():
 p=argparse.ArgumentParser();p.add_argument('--long',action='store_true');p.add_argument('--short-project',type=Path);args=p.parse_args()
 if platform.system()!='Linux':raise SystemExit('Execute os renders no ambiente Cloud Linux existente.')
 out=Path(os.environ.get('AV_WORK_ROOT','/tmp/av-work')).resolve()/'validation';out.mkdir(parents=True,exist_ok=True)
 (R/'reports').mkdir(exist_ok=True);report={}
 report['infrastructure']=run('test1-infrastructure',[sys.executable,R/'scripts/doctor.py'])
 if report['infrastructure']['exit_code']:raise SystemExit('Infraestrutura incompleta; consulte reports.')
 public=T/'public';public.mkdir(exist_ok=True)
 report['audio_fixture']=run('test-tone',['ffmpeg','-v','error','-y','-f','lavfi','-i','sine=frequency=330:duration=3','-af','afade=t=in:d=0.08,afade=t=out:st=2.5:d=0.5',public/'cloud-smoke.wav'])
 cli=T/'node_modules/@remotion/cli/remotion-cli.js'
 for name,composition in [('smoke10','Smoke10')]+([('load360','Load360')] if args.long else []):
  movie=out/(name+'.mp4')
  report[name]=run('test-'+name,['node',cli,'render','src/cloud-index.tsx',composition,movie,'--concurrency=2','--crf=16','--is-production=false'],T)
  if not report[name]['exit_code']:
   report[name]['decode']=run('decode-'+name,['ffmpeg','-v','error','-xerror','-i',movie,'-f','null','-'])
   report[name]['bytes']=movie.stat().st_size
 if args.short_project:
  project=args.short_project.resolve()
  report['short_validate']=run('test3-short-validate',['node',R/'.agents/skills/directing-stickman-videos/scripts/autopilot.mjs','validate',project,'--seconds','35'])
  if not report['short_validate']['exit_code']:report['short_render']=run('test3-short-render',['node',R/'.agents/skills/directing-stickman-videos/scripts/autopilot.mjs','preview',project,'--seconds','35'])
 else:report['short']={'status':'pending-story-authored-native-B-project'}
 report['storage']={'status':'pending-confirmed-drive-authentication-and-roundtrip'}
 report['review']={'playback':'pending','listening':'pending','creative_acceptance':'pending','long_story':'pending','note':'Load360 is a rendering load fixture, not a six-minute creative film.'}
 (R/'reports/cloud-validation.json').write_text(json.dumps(report,indent=2),encoding='utf8')
 print('Resultados em reports/cloud-validation.json. A revisão audiovisual deve registrar observações reais.')
if __name__=='__main__':main()
