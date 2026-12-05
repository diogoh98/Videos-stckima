#!/usr/bin/env python3
"""Backup verificável com rclone. A limpeza é manual e limitada a .av-tmp."""
import argparse, hashlib, json, os, shutil, subprocess, sys, time
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
RECEIPT='.av-backup-receipt.json'
def hashes(root):
 result={}
 for p in sorted(root.rglob('*')):
  rel=p.relative_to(root)
  if rel.parts[0] in ('.av-tmp',RECEIPT):continue
  if p.is_symlink():raise ValueError(f'Links simbólicos não são permitidos no backup: {rel}')
  if p.is_file():
   h=hashlib.sha256()
   with p.open('rb') as f:
    for block in iter(lambda:f.read(1048576),b''):h.update(block)
   result[rel.as_posix()]={'bytes':p.stat().st_size,'sha256':h.hexdigest()}
 if not result:raise ValueError('Projeto sem arquivos para proteger')
 return result
def call(*args):subprocess.run(['rclone',*args],check=True)
def remote_ok(remote):
 if not remote or ':' not in remote or remote.startswith(':') or remote.endswith(':'):raise ValueError('Informe remote:path específico, não a raiz.')
def check(root,remote):call('check',str(root),remote,'--download','--one-way','--exclude','/.av-tmp/**','--exclude','/'+RECEIPT)
def main():
 p=argparse.ArgumentParser();p.add_argument('action',choices=['backup','verify','cleanup']);p.add_argument('project',type=Path);p.add_argument('remote');p.add_argument('--yes',action='store_true');p.add_argument('--restored',type=Path);a=p.parse_args()
 root=a.project.resolve(strict=True)
 if not root.is_dir() or root==Path(root.anchor):raise ValueError('Diretório de projeto inválido')
 remote_ok(a.remote);receipt=root/RECEIPT
 if a.action=='backup':
  if receipt.exists():raise FileExistsError('Recibo existente preservado; use outro destino de projeto ou revise manualmente')
  before=hashes(root);call('copy',str(root),a.remote,'--immutable','--exclude','/.av-tmp/**','--exclude','/'+RECEIPT);check(root,a.remote)
  if before!=hashes(root):raise RuntimeError('Projeto mudou durante o backup; nenhum recibo registrado')
  with receipt.open('x',encoding='utf8') as f:json.dump({'remote':a.remote,'files':before,'verified_at':time.time()},f,ensure_ascii=False,indent=2)
 else:
  record=json.loads(receipt.read_text(encoding='utf8'))
  if record['remote']!=a.remote or record['files']!=hashes(root):raise RuntimeError('Recibo incompatível ou arquivos alterados')
  check(root,a.remote)
  if record['files']!=hashes(root):raise RuntimeError('Projeto mudou durante verificação')
  if a.action=='cleanup':
   tmp=root/'.av-tmp'
   if not a.yes:raise ValueError('Limpeza exige --yes e verificação nova')
   if a.restored is None:raise ValueError('Limpeza exige uma cópia restaurada independente com --restored')
   restored=a.restored.resolve(strict=True)
   if restored==root or root in restored.parents or restored in root.parents or not restored.is_dir():raise ValueError('A restauração deve ficar em diretório independente')
   if hashes(restored)!=record['files']:raise RuntimeError('Restauração não corresponde aos arquivos protegidos')
   if tmp.is_symlink() or not tmp.is_dir() or tmp.resolve().parent!=root:raise ValueError('Pasta temporária ausente ou insegura')
   if not (tmp/'.audiovisual-temporary').is_file():raise ValueError('Marcador temporário ausente')
   shutil.rmtree(tmp)
 print(json.dumps({'action':a.action,'project':str(root),'remote':a.remote,'verified':True,'files':len(hashes(root))},ensure_ascii=False))
if __name__=='__main__':
 try:main()
 except (OSError,ValueError,RuntimeError,subprocess.CalledProcessError) as e:print(str(e),file=sys.stderr);sys.exit(1)

