#!/usr/bin/env python3
import json, os, platform, shutil, subprocess, time
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
skill=Path(os.environ.get('STICKMAN_SKILL',ROOT/'.agents/skills/directing-stickman-videos')).resolve()
start=time.monotonic(); tools={}
for name in ('node','npm','python3','ffmpeg','ffprobe','chromium','chromium-browser','rclone'):
 path=shutil.which(name); tools[name]={'path':path,'available':bool(path)}
report={'platform':platform.platform(),'tools':tools,'skill_present':(skill/'SKILL.md').is_file(),'skill_runtime_present':(skill/'node_modules').is_dir(),'remotion_present':(ROOT/'node_modules/remotion').exists(),'pillow':False,'elapsed_seconds':round(time.monotonic()-start,3),'cloud_indicator':'environment_variable_present' if os.environ.get('CODEX_CLOUD') else 'unknown','review':'not_performed'}
try:
 import PIL
 report['pillow']=True;report['pillow_version']=PIL.__version__
except ImportError:pass
print(json.dumps(report,ensure_ascii=False,indent=2))

