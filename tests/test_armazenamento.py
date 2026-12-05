import importlib.util, json, tempfile, unittest
from unittest.mock import patch
from pathlib import Path
spec=importlib.util.spec_from_file_location('armazenamento',Path(__file__).resolve().parents[1]/'scripts'/'armazenamento.py')
mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod)
class StorageTests(unittest.TestCase):
 def test_manifest_excludes_scratch_and_receipt(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d);(p/'project.json').write_text('{}');(p/'.av-tmp').mkdir();(p/'.av-tmp'/'frame').write_text('x');(p/mod.RECEIPT).write_text('{}')
   h=mod.hashes(p);self.assertEqual(list(h),['project.json']);self.assertEqual(h['project.json']['bytes'],2)
 def test_reject_root_remote(self):
  for value in ('','drive:',':path'):
   with self.assertRaises(ValueError):mod.remote_ok(value)
 def test_file_change_updates_digest(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d);f=p/'a';f.write_text('a');before=mod.hashes(p);f.write_text('b');self.assertNotEqual(before,mod.hashes(p))
 def test_cleanup_requires_matching_remote_verification(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d);(p/'project.json').write_text('{}');tmp=p/'.av-tmp';tmp.mkdir();(tmp/'.audiovisual-temporary').write_text('');(tmp/'frame').write_text('x')
   (p/mod.RECEIPT).write_text(json.dumps({'remote':'drive:project','files':mod.hashes(p)}))
   restored=p.parent/(p.name+'-restored');restored.mkdir();(restored/'project.json').write_text('{}')
   with patch.object(mod,'check',side_effect=RuntimeError('transferencia nao verificada')),patch('sys.argv',['armazenamento','cleanup',str(p),'drive:project','--yes','--restored',str(restored)]):
    with self.assertRaises(RuntimeError):mod.main()
   self.assertTrue((tmp/'frame').exists())
   with patch.object(mod,'check'),patch('sys.argv',['armazenamento','cleanup',str(p),'drive:project','--yes','--restored',str(restored)]):mod.main()
   self.assertFalse(tmp.exists());self.assertTrue((p/'project.json').exists())
if __name__=='__main__':unittest.main()

