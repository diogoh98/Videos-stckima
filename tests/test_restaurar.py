import hashlib,json,subprocess,sys,tempfile,unittest,zipfile
from pathlib import Path
SCRIPT=Path(__file__).resolve().parents[1]/'scripts'/'restaurar_skill.py'
class RestoreTests(unittest.TestCase):
 def test_restore_and_no_overwrite(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d);z=p/'skill.zip';data=b'skill';record={'SKILL.md':{'sha256':hashlib.sha256(data).hexdigest(),'bytes':len(data)}}
   with zipfile.ZipFile(z,'w') as out:out.writestr('manifesto-sha256.json',json.dumps(record));out.writestr('directing-stickman-videos/SKILL.md',data)
   target=p/'skill';run=lambda:subprocess.run([sys.executable,str(SCRIPT),str(z),str(target)],capture_output=True)
   self.assertEqual(run().returncode,0);self.assertEqual((target/'SKILL.md').read_bytes(),data);self.assertNotEqual(run().returncode,0)
 def test_reject_traversal(self):
  with tempfile.TemporaryDirectory() as d:
   p=Path(d);z=p/'skill.zip';data=b'bad';record={'../evil':{'sha256':hashlib.sha256(data).hexdigest(),'bytes':len(data)}}
   with zipfile.ZipFile(z,'w') as out:out.writestr('manifesto-sha256.json',json.dumps(record));out.writestr('directing-stickman-videos/../evil',data)
   r=subprocess.run([sys.executable,str(SCRIPT),str(z),str(p/'skill')],capture_output=True);self.assertNotEqual(r.returncode,0);self.assertFalse((p/'evil').exists())
