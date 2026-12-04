import json
import tempfile
import unittest
import wave
from pathlib import Path
import avflow
import components

class LocalFlowTests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);self.old=avflow.DATA;avflow.DATA=self.root/'state'
 def tearDown(self):avflow.DATA=self.old;self.tmp.cleanup()
 def test_cache_content_and_parameters_invalidate_and_never_overwrite(self):
  f=self.root/'input.bin';f.write_bytes(b'original')
  a=avflow.store('voice',f,{'rate':1});b=avflow.store('voice',f,{'rate':1});c=avflow.store('voice',f,{'rate':2})
  self.assertFalse(a['hit']);self.assertTrue(b['hit']);self.assertNotEqual(a['key'],c['key'])
  out=self.root/'copy.bin';avflow.retrieve(a['key'],out);self.assertEqual(out.read_bytes(),b'original')
  with self.assertRaises(FileExistsError):avflow.retrieve(a['key'],out)
  f.write_bytes(b'changed');self.assertNotEqual(a['key'],avflow.store('voice',f,{'rate':1})['key'])
 def test_corruption_is_detected(self):
  f=self.root/'a';f.write_bytes(b'content');a=avflow.store('image',f,{})
  Path(a['path']).write_bytes(b'corrupt')
  with self.assertRaises(ValueError):avflow.retrieve(a['key'],self.root/'result')
 def test_index_updates_and_reports_missing(self):
  root=self.root/'assets';root.mkdir();f=root/'luz.png';f.write_bytes(b'1')
  self.assertEqual(avflow.scan(root)['hashed'],1);self.assertEqual(avflow.scan(root)['hashed'],0)
  f.write_bytes(b'22');self.assertEqual(avflow.scan(root)['hashed'],1);f.unlink()
  self.assertFalse(avflow.find('luz',10)[0]['exists'])
 def test_incomplete_timeline_and_missing_assets(self):
  wav=self.root/'voice.wav'
  with wave.open(str(wav),'wb') as w:w.setparams((1,2,8000,0,'NONE','not compressed'));w.writeframes(b'\0\0'*16000)
  p=self.root/'project.json';p.write_text(json.dumps({'voice':{'path':'voice.wav'},'shots':[{'start':0,'end':1,'layers':[{'type':'image','path':'missing.png'}]}],'captions':[]}),encoding='utf-8')
  result=avflow.check(p);self.assertEqual(result['status'],'technical_only');types={x['type'] for x in result['issues']};self.assertIn('missing_image',types)
  if avflow.shutil.which('ffprobe'):self.assertIn('incomplete_timeline',types)
 def test_checkpoint_hash_changes_with_source(self):
  p=self.root/'project.json';p.write_text('{}',encoding='utf-8');a=avflow.checkpoint(p,'planning','real state');p.write_text('{"a":1}',encoding='utf-8');b=avflow.checkpoint(p,'production','real state')
  self.assertNotEqual(a['project_sha256'],b['project_sha256']);self.assertEqual(json.loads(Path(b['path']).read_text(encoding='utf-8'))['approval'],'not_inferred')
  self.assertTrue(avflow.resume(p)['project_unchanged']);p.write_text('{"a":2}',encoding='utf-8');self.assertFalse(avflow.resume(p)['project_unchanged'])
 def test_components_preserve_inputs_and_timing(self):
  original=components.image_layer('object','art/a.png',10,20,100,80)
  motion=components.translate(original,(10,20),(30,40),1.5)
  self.assertNotIn('keys',original);self.assertEqual(motion['keys'][-1],{'t':1.5,'x':30,'y':40})
  self.assertEqual(components.fade(original,.5)['keys'][-1]['alpha'],1)
  self.assertEqual(components.cut(0,2,[motion])['end'],2)
  self.assertEqual(components.sound_event(1,'a.wav',.1)['kind'],'file')
  with self.assertRaises(ValueError):components.caption(0,1,'a\nb')
  with self.assertRaises(ValueError):components.translate(original,(0,0),(1,1),0)
if __name__=='__main__':unittest.main()
