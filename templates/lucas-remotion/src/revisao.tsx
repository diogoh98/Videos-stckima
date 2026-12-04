import React from 'react';
import {AbsoluteFill,Sequence,Audio,staticFile,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';
import timeline from '../timeline.json';
import captions from '../captions.json';
import {Actor,Pen,Script,Type,ink,red,green,ease} from './ink';
import {Posts,Montage,Fantasy} from './posts';
import {Portfolio,Exercise,Page,Goals,Comparison} from './pages';
import {Browser,Room,Time,Closed,Ledger,Message,Charge,Calendar} from './objects';
import './style.css';
type Shot=typeof timeline[number];
function Hero({s}:{s:Shot}){
 const reverse=s.state===1, x=reverse?679:192,artX=reverse?172:630;
 const words=s.title.split(' ');let lines=[''];
 for(const word of words){let last=lines.length-1;if(lines[last]&&lines[last].length+word.length>17)lines.push(word);else lines[last]+=(lines[last]?' ':'')+word;}
 const tx=reverse?x:x+365;
 return <g><Actor n={s.actor} x={artX} y={127} w={467} h={387}/>{lines.map((v,i)=><Script key={i} x={tx} y={273+(i-(lines.length-1)/2)*64} size={61} align={reverse?'start':'end'}>{v}</Script>)}
 <Pen d={reverse?'M680 315 Q648 314 622 333 m4 -9 -6 11 13 -2':'M557 316 Q594 315 619 334 m-11 -2 13 3 -4 -11'} c="#a3884c" w={2.8}/></g>;
}
function ShotView({s}:{s:Shot}){
 const frame=useCurrentFrame();const p={state:s.state,title:s.title,frame,actor:s.actor};
 if(s.kind==='hero')return <Hero s={s}/>;
 if(s.kind==='post')return <Posts {...p}/>;
 if(s.kind==='montage')return <Montage {...p}/>;
 if(s.kind==='fantasy')return <Fantasy {...p}/>;
 if(s.kind==='room')return <Room {...p}/>;
 if(s.kind==='ending')return <g><Script x={640} y={227} align="middle" size={67}>E para você?</Script><Script x={640} y={308} align="middle" size={44}>Uma primeira coisa possível…</Script><Pen d="M365 384 Q609 391 916 377" c="#9e8656" w={3.2} progress={ease(frame,0,19)}/></g>;
 const doc=s.kind==='page'||s.kind==='goals'||s.kind==='exercise';
 const panel=doc?(s.kind==='page'?<Page {...p}/>:s.kind==='goals'?<Goals {...p}/>:<Exercise {...p}/>):s.kind==='compare'?<Comparison {...p}/>:s.kind==='portfolio'?<Portfolio {...p}/>:s.kind==='browser'?<Browser {...p}/>:s.kind==='clock'?<Time {...p}/>:s.kind==='closed'?<Closed {...p}/>:s.kind==='ledger'?<Ledger {...p}/>:s.kind==='message'?<Message {...p}/>:s.kind==='charge'?<Charge/>:<Calendar {...p}/>;
 const actor=!!s.actor;
 // The paper or object owns the shot. A reaction is placed alongside its detail when the voice calls for it.
 const x=actor?121:207;const factor=actor?.99:1.2;
 return <g>{!doc&&<Script x={actor?202:640} y={112} size={53} align={actor?'start':'middle'}>{s.title}</Script>}
 <g transform={`translate(${x} ${doc?(actor?93:78):132}) scale(${factor})`}>{panel}</g>
 {actor&&<Actor n={s.actor} x={818} y={194} w={331} h={301}/>}</g>;
}
function Subtitles(){
 const t=useCurrentFrame()/useVideoConfig().fps;
 const cue=captions.find(c=>c.start<=t&&t<c.end);
 return <div style={{position:'absolute',top:610,left:48,width:1184,height:110,display:'flex',justifyContent:'center',alignItems:'center',font:'600 34px NotoSans',color:'#202020',whiteSpace:'nowrap'}}>{cue?.text}</div>;
}
function EndingFade(){
 const frame=useCurrentFrame();
 return <AbsoluteFill style={{background:'#fdfdfc',opacity:interpolate(frame,[12783,12815],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}}/>;
}
export const LucasFilm=({usarPistasSeparadas=false}:{usarPistasSeparadas?:boolean})=> <AbsoluteFill style={{background:'#fdfdfc'}}>
 <div style={{position:'absolute',inset:'0 0 110px',backgroundImage:'linear-gradient(rgba(76,90,105,.036) 1px,transparent 1px),linear-gradient(90deg,rgba(76,90,105,.036) 1px,transparent 1px)',backgroundSize:'64px 64px'}}/>
 {timeline.map((s,i)=><Sequence key={i} name={s.title+' · '+s.speech} from={s.start} durationInFrames={(timeline[i+1]?.start??12816)-s.start}><svg width={1280} height={610} viewBox="0 0 1280 610"><ShotView s={s}/></svg></Sequence>)}
 <Subtitles/><EndingFade/>{usarPistasSeparadas?<><Audio src={staticFile('narracao_completa.wav')} name="Narração original"/><Audio src={staticFile('trilha_original.wav')} volume={0.1} loop name="Música original"/></>:<Audio src={staticFile('mix_v03.wav')} name="Narração e música • mix preservada"/>}</AbsoluteFill>;

