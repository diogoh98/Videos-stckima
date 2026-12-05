#!/usr/bin/env python3
"""Restaura um snapshot da skill sem sobrescrever e confere todos os hashes."""
import hashlib,json,os,shutil,sys,tempfile,zipfile
from pathlib import Path,PurePosixPath
archive=Path(sys.argv[1]).resolve(strict=True);target=Path(sys.argv[2]).absolute()
if target.exists() or target.is_symlink():raise FileExistsError(f'Destino já existe: {target}')
target.parent.mkdir(parents=True,exist_ok=True)
tmp=Path(tempfile.mkdtemp(prefix='.skill-restore-',dir=target.parent))
try:
 with zipfile.ZipFile(archive) as z:
  records=json.loads(z.read('manifesto-sha256.json'));prefix='directing-stickman-videos/'
  names=z.namelist()
  if len(names)!=len(set(names)):raise ValueError('Entradas duplicadas no arquivo')
  expected={prefix+k for k in records}
  if set(names)!=(expected|{'manifesto-sha256.json'}):raise ValueError('Conteúdo não corresponde ao manifesto')
  for rel,meta in records.items():
   path=PurePosixPath(rel)
   if path.is_absolute() or '..' in path.parts or '\\' in rel:raise ValueError(f'Caminho inseguro: {rel}')
   dest=tmp.joinpath(*path.parts);dest.parent.mkdir(parents=True,exist_ok=True);h=hashlib.sha256();n=0
   with z.open(prefix+rel) as src,dest.open('xb') as out:
    for block in iter(lambda:src.read(1048576),b''):h.update(block);n+=len(block);out.write(block)
   if h.hexdigest()!=meta['sha256'] or n!=meta['bytes']:raise ValueError(f'Arquivo corrompido: {rel}')
 if not (tmp/'SKILL.md').is_file():raise ValueError('SKILL.md ausente')
 os.rename(tmp,target)
 print(json.dumps({'restored':str(target),'files':len(records),'hashes':'verified'}))
finally:
 if tmp.exists():shutil.rmtree(tmp)
