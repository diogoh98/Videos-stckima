import argparse,hashlib,json,shutil,zipfile,tempfile
from pathlib import Path
R=Path(__file__).resolve().parents[1]
def main():
 p=argparse.ArgumentParser();p.add_argument('archive',type=Path);p.add_argument('destination',type=Path);a=p.parse_args()
 expected=json.loads((R/'manifests/lucas-assets.json').read_text(encoding='utf8'))
 h=hashlib.sha256()
 with a.archive.open('rb') as f:
  for chunk in iter(lambda:f.read(1024*1024),b''):h.update(chunk)
 actual=h.hexdigest()
 if actual!=expected['sha256']:raise SystemExit('SHA-256 do pacote original divergiu.')
 if a.destination.exists():raise SystemExit('O destino precisa ser novo.')
 with tempfile.TemporaryDirectory() as d:
  root=Path(d)
  with zipfile.ZipFile(a.archive) as z:
   for name in z.namelist():
    q=Path(name)
    if q.is_absolute() or '..' in q.parts or '\\' in name:raise ValueError('Caminho ZIP inválido.')
   if z.testzip():raise ValueError('ZIP corrompido.')
   z.extractall(root)
  sources=list(root.glob('*/public'))
  if len(sources)!=1:raise ValueError('Pacote sem public/ único.')
  shutil.copytree(R/'templates/lucas-remotion',a.destination,ignore=shutil.ignore_patterns('node_modules','public'))
  shutil.copytree(sources[0],a.destination/'public')
 print('Projeto restaurado com template atual e mídias originais verificadas.')
if __name__=='__main__':main()
