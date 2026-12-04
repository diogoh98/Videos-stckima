import React from 'react';
import {AbsoluteFill,Audio,Composition,registerRoot,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
// A technical animation fixture, separate from creative acceptance of any style.
function Diagnostic(){
 const frame=useCurrentFrame();const {fps,durationInFrames}=useVideoConfig();
 const t=frame/fps;const phase=Math.floor(t/3)%3;
 const p=Math.min(1,(frame%(fps*3))/(fps*1.5));
 const captions=['O traço aparece em sequência.','A informação muda na timeline.','Áudio e legenda acompanham o teste.'];
 return <AbsoluteFill style={{background:'#fdfdfc',fontFamily:'sans-serif',alignItems:'center',justifyContent:'center'}}>
 <svg viewBox="0 0 1280 720" style={{width:'100%',height:'100%'}}>
 <path d={phase===0?'M240 390 Q500 170 930 350':phase===1?'M260 390 L540 390 540 230 900 230':'M290 360 Q440 300 570 370 T920 330'} fill="none" stroke="#29282b" strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1-p}/>
 <circle cx={270+p*630} cy={phase===1?230:350} r="18" fill="#eac565"/>
 <text x="640" y="150" textAnchor="middle" fontSize="44" fill="#29282b">Verificação técnica · {Math.floor(t)} s</text>
 <text x="640" y="625" textAnchor="middle" fontSize="29" fill="#29282b">{captions[phase]}</text>
 </svg><Audio src={staticFile('cloud-smoke.wav')} loop volume={.25}/></AbsoluteFill>;
}
const Root=()=> <><Composition id="Smoke10" component={Diagnostic} width={1280} height={720} fps={30} durationInFrames={300}/><Composition id="Load360" component={Diagnostic} width={1920} height={1080} fps={30} durationInFrames={10800}/></>;
registerRoot(Root);
