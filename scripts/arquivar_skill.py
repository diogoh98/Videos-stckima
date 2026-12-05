#!/usr/bin/env python3
"""Gera uma cópia da instalação local, exceto dependências baixadas e segredos óbvios."""
import argparse, hashlib, json, zipfile
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('skill',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
root=a.skill.resolve(strict=True);out=a.output.resolve()
if not (root/'SKILL.md').is_file():raise ValueError('Skill inválida')
if out.exists() or root in out.parents:raise ValueError('Destino já existe ou fica dentro da skill')
blocked={'node_modules','.git','__pycache__','.env'}
manifest={}
with zipfile.ZipFile(out,'x',compression=zipfile.ZIP_DEFLATED,compresslevel=1,allowZip64=True) as z:
 for f in sorted(root.rglob('*')):
  rel=f.relative_to(root)
  if blocked.intersection(rel.parts) or f.is_symlink() or not f.is_file():continue
  if f.name.lower().startswith('.env') or f.suffix.lower() in ('.pem','.key'):raise ValueError(f'Possível segredo: {rel}')
  h=hashlib.sha256()
  with f.open('rb') as inp,z.open('directing-stickman-videos/'+rel.as_posix(),'w',force_zip64=True) as dest:
   for b in iter(lambda:inp.read(1048576),b''):h.update(b);dest.write(b)
  manifest[rel.as_posix()]={'sha256':h.hexdigest(),'bytes':f.stat().st_size}
 z.writestr('manifesto-sha256.json',json.dumps(manifest,ensure_ascii=False,indent=2))
print(json.dumps({'archive':str(out),'files':len(manifest),'bytes':out.stat().st_size},ensure_ascii=False))
