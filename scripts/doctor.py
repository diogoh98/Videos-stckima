import json,subprocess,platform,shutil,time,os
from pathlib import Path
R=Path(__file__).resolve().parents[1]
def cmd(argv):
 t=time.monotonic()
 try:
  p=subprocess.run(argv,capture_output=True,text=True,encoding='utf8',errors='replace',timeout=120)
  return dict(code=p.returncode,seconds=round(time.monotonic()-t,3),output=(p.stdout+p.stderr)[-4000:])
 except (OSError,subprocess.TimeoutExpired) as e:return dict(code=-1,error=type(e).__name__)
reports={}
for name,args in {'python':['python3','--version'],'node':['node','--version'],'ffmpeg':['ffmpeg','-version'],'ffprobe':['ffprobe','-version'],'rclone':['rclone','version']}.items():reports[name]=cmd(args)
env=os.environ.copy()
os.environ['STICKMAN_SKILL']=str(R/'.agents/skills/directing-stickman-videos')
for style in ['B1','B4','B8']:
 reports['workflow_'+style]=cmd(['python3',str(R/'infra/avflow.py'),'official','workflow','--style',style,'--ratio','16:9'])
result=dict(platform=platform.platform(),technical_only=True,audiovisual_review='pending',tools=reports)
(R/'reports').mkdir(exist_ok=True)
(R/'reports/doctor.json').write_text(json.dumps(result,indent=2),encoding='utf8')
print(json.dumps({k:v['code'] for k,v in reports.items()}))
if any(v['code'] for v in reports.values()):raise SystemExit(1)
