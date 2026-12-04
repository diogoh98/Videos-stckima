import importlib.util,json,tempfile,unittest,zipfile
from pathlib import Path
spec=importlib.util.spec_from_file_location('archive',Path(__file__).resolve().parents[1]/'scripts/archive.py')
a=importlib.util.module_from_spec(spec);spec.loader.exec_module(a)
class RecoveryTests(unittest.TestCase):
 def test_roundtrip_excludes_credentials_and_dependencies(self):
  with tempfile.TemporaryDirectory() as d:
   root=Path(d);p=root/'project';p.mkdir();(p/'src').mkdir();(p/'src/code.txt').write_text('editable');(p/'.env').write_text('private')
   (p/'node_modules').mkdir();(p/'node_modules/fake.txt').write_text('installed')
   bundle=root/'recover.zip';a.pack(p,bundle)
   self.assertEqual(a.verify_bundle(bundle),1)
   target=root/'restored';a.restore(bundle,target);self.assertEqual((target/'src/code.txt').read_text(),'editable');self.assertFalse((target/'.env').exists())
 def test_rejects_path_traversal(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)/'bad.zip'
   with zipfile.ZipFile(p,'w') as z:z.writestr('_RECOVERY_MANIFEST.json',json.dumps({'../escape':'bad'}));z.writestr('../escape','bad')
   with self.assertRaises(ValueError):a.restore(p,Path(d)/'restored')
   self.assertFalse((Path(d)/'escape').exists())
 def test_refuses_archive_inside_project(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d)
   with self.assertRaises(ValueError):a.pack(p,p/'bad.zip')
 def test_cleanup_refuses_outside_staging(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d);outside=p/'original';outside.mkdir();staging=p/'cache';staging.mkdir();receipt=p/'r.json'
   receipt.write_text(json.dumps({'stage':str(outside)}))
   with self.assertRaises(ValueError):a.clean(receipt,staging)
   self.assertTrue(outside.exists())
if __name__=='__main__':unittest.main()
