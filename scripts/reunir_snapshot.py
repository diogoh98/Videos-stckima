#!/usr/bin/env python3
"""Reúne os volumes, validando SHA-256 de cada parte e do arquivo completo."""
import argparse,hashlib,json,os,tempfile
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('manifest',type=Path);p.add_argument('output',type=Path);p.add_argument('--sha256',required=True);a=p.parse_args()
manifest=a.manifest.resolve(strict=True);out=a.output.absolute()
if out.exists() or out.is_symlink():raise FileExistsError(out)
parts=json.loads(manifest.read_text(encoding='utf8'));out.parent.mkdir(parents=True,exist_ok=True)
fd,tmp=tempfile.mkstemp(prefix='.snapshot-',dir=out.parent);total=hashlib.sha256()
try:
 with os.fdopen(fd,'wb') as dest:
  for item in parts:
   name=item['file']
   if Path(name).name!=name:raise ValueError('Nome de volume inválido')
   part=manifest.parent/name;h=hashlib.sha256();size=0
   with part.open('rb') as f:
    for block in iter(lambda:f.read(1048576),b''):dest.write(block);total.update(block);h.update(block);size+=len(block)
   if size!=item['size'] or h.hexdigest()!=item['sha256']:raise ValueError(f'Volume inválido: {name}')
 if total.hexdigest().lower()!=a.sha256.lower():raise ValueError('Hash do arquivo completo não confere')
 if out.exists():raise FileExistsError(out)
 os.rename(tmp,out);print(json.dumps({'output':str(out),'sha256':total.hexdigest(),'bytes':out.stat().st_size}))
finally:
 if os.path.exists(tmp):os.unlink(tmp)
