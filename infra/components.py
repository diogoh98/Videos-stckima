"""Small declarative helpers for compatible official B1–B4 manifests.

These only construct reusable data; the chosen style's rules and visual review
remain authoritative. Coordinates use the official design plane.
"""
from copy import deepcopy
import math

def _positive(value, label):
 if not isinstance(value,(int,float)) or not math.isfinite(value) or value <= 0:raise ValueError(label+' must be positive and finite')
 return value
def image_layer(identifier,path,x,y,w,h):
 if not identifier or not path:raise ValueError('id and path are required')
 _positive(w,'width');_positive(h,'height')
 return {'id':identifier,'type':'image','path':path,'x':x,'y':y,'w':w,'h':h}
def translate(layer,start,end,duration):
 _positive(duration,'duration');out=deepcopy(layer)
 out['keys']=[{'t':0,'x':start[0],'y':start[1]},{'t':duration,'x':end[0],'y':end[1]}]
 return out
def fade(layer,duration,appear=True):
 _positive(duration,'duration');out=deepcopy(layer)
 out['keys']=[{'t':0,'alpha':0 if appear else 1},{'t':duration,'alpha':1 if appear else 0}]
 return out
def cut(start,end,layers):
 if start<0 or end<=start or not layers:raise ValueError('valid interval and layers are required')
 return {'start':start,'end':end,'layers':deepcopy(layers)}
def caption(start,end,text):
 if start<0 or end<=start or not text.strip() or '\n' in text:raise ValueError('valid interval and single-line text are required')
 return {'start':start,'end':end,'text':text}
def sound_event(time,path,gain):
 if time<0 or not path or not 0<=gain<=1:raise ValueError('valid time, path and gain are required')
 return {'time':time,'kind':'file','path':path,'gain':gain}
