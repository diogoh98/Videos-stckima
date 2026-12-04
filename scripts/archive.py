"""Versioned recovery bundles with remote round-trip verification before cache cleanup."""
import argparse,hashlib,json,os,shutil,subprocess,tempfile,zipfile,uuid
from pathlib import Path
def digest(p):
 h=hashlib.sha256()
 with p.open('rb') as f:
  for chunk in iter(lambda:f.read(1024*1024),b''):h.update(chunk)
 return h.hexdigest()
def call(*argv):subprocess.run(argv,check=True,stdout=subprocess.DEVNULL)
def pack(project,out):
 project=project.resolve(strict=True);out=out.resolve()
 if out.is_relative_to(project):raise ValueError('O arquivo deve ficar fora do projeto.')
 manifest={}
 skip={'.git','node_modules','.venv','__pycache__','.cache'}
 with zipfile.ZipFile(out,'x',zipfile.ZIP_DEFLATED,compresslevel=4) as z:
  for f in sorted(project.rglob('*')):
   rel=f.relative_to(project)
   if skip.intersection(rel.parts) or f.name.startswith('.env') or f.suffix in {'.pem','.key'}:continue
   if f.is_symlink():raise ValueError('Resolva links do projeto antes de arquivar.')
   if not f.is_file():continue
   manifest[rel.as_posix()]=digest(f);z.write(f,rel.as_posix())
  z.writestr('_RECOVERY_MANIFEST.json',json.dumps(manifest,indent=2))
 return manifest
def verify_bundle(archive):
 with zipfile.ZipFile(archive) as z:
  manifest=json.loads(z.read('_RECOVERY_MANIFEST.json'))
  if not manifest:raise ValueError('Pacote vazio.')
  for name,expected in manifest.items():
   p=Path(name)
   if p.is_absolute() or '..' in p.parts or '\\' in name:raise ValueError('Caminho inseguro no pacote.')
   if hashlib.sha256(z.read(name)).hexdigest()!=expected:raise ValueError('Mídia corrompida.')
 return len(manifest)
def upload(project,root,remote):
 root=root.resolve();root.mkdir(parents=True,exist_ok=True)
 stage=root/('export-'+uuid.uuid4().hex);stage.mkdir()
 bundle=stage/(project.name+'.zip')
 pack(project,bundle);count=verify_bundle(bundle);sha=digest(bundle)
 target=remote.rstrip('/')+'/'+project.name+'/'+sha+'.zip'
 call('rclone','copyto',str(bundle),target,'--immutable')
 with tempfile.TemporaryDirectory(dir=stage) as d:
  restored=Path(d)/'roundtrip.zip'
  call('rclone','copyto',target,str(restored))
  if digest(restored)!=sha:raise ValueError('A cópia remota divergiu.')
  verify_bundle(restored)
 receipt=dict(schema=1,remote=target,sha256=sha,files=count,stage=str(stage),bundle=str(bundle),recovery_verified=True)
 receipt_path=root/(sha+'.receipt.json')
 receipt_path.write_text(json.dumps(receipt,indent=2),encoding='utf8')
 return receipt_path
def clean(receipt,root):
 root=root.resolve(strict=True);r=json.loads(receipt.read_text())
 stage=Path(r['stage']).resolve(strict=True)
 if not stage.is_relative_to(root) or stage.parent!=root or not stage.name.startswith('export-'):raise ValueError('Área de limpeza inválida.')
 if not r.get('recovery_verified') or digest(Path(r['bundle']))!=r['sha256']:raise ValueError('Recibo inválido ou pacote alterado.')
 # Re-fetch immediately before deletion, and verify every recoverable project member.
 with tempfile.TemporaryDirectory() as d:
  copy=Path(d)/'verify.zip';call('rclone','copyto',r['remote'],str(copy))
  if digest(copy)!=r['sha256']:raise ValueError('Objeto remoto alterado.')
  verify_bundle(copy)
 shutil.rmtree(stage)
def restore(archive,destination):
 verify_bundle(archive)
 if destination.exists():raise ValueError('Destino de restauração já existe.')
 with zipfile.ZipFile(archive) as z:
  # Verify all entries, including unexpected entries outside the manifest.
  names=z.namelist()
  for name in names:
   p=Path(name)
   if p.is_absolute() or '..' in p.parts or '\\' in name:raise ValueError('Caminho inseguro.')
  destination.mkdir(parents=True)
  z.extractall(destination)
if __name__=='__main__':
 p=argparse.ArgumentParser();s=p.add_subparsers(dest='action',required=True)
 a=s.add_parser('upload');a.add_argument('project',type=Path);a.add_argument('--staging',type=Path,required=True);a.add_argument('--remote',required=True)
 a=s.add_parser('clean');a.add_argument('receipt',type=Path);a.add_argument('--staging',type=Path,required=True)
 a=s.add_parser('restore');a.add_argument('archive',type=Path);a.add_argument('destination',type=Path)
 a=p.parse_args()
 if a.action=='upload':print(upload(a.project,a.staging,a.remote))
 elif a.action=='clean':clean(a.receipt,a.staging)
 else:restore(a.archive,a.destination)
