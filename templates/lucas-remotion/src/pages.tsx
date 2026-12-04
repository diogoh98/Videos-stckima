import React from 'react';
import {Notebook, Pen, Script, Pencil, Tick, gold, ink, red, green, paper, slate, ease, Type} from './ink';
interface Props {state:number; frame:number; title:string}
const goals=['Estudar todos os dias','Aprender uma habilidade','Melhorar o currículo','Fazer exercícios','Guardar dinheiro','Dormir mais cedo'];
function Writing({text,x,y,frame,size=40}:{text:string,x:number,y:number,frame:number,size?:number}){
 const progress=Math.min(1,Math.max(0,frame/Math.max(24,text.length*1.7)));
 const width=text.length*size*.365;
 const id=React.useId().replace(/:/g,'');
 return <g><defs><clipPath id={id}><rect x={x-2} y={y-size} width={width*progress+3} height={size*1.4}/></clipPath></defs>
 <g clipPath={'url(#'+id+')'}><Script x={x} y={y} size={size} textLength={width} lengthAdjust="spacingAndGlyphs">{text}</Script></g>
 {progress>0&&progress<1&&<g><Pencil x={x+width*progress} y={y+2} r={18}/>
 <g transform={`translate(${x+width*progress} ${y+2}) rotate(18)`}>
 <Pen d="M169 59 Q122 32 83 -9 Q67 -25 51 -34 Q42 -42 45 -48 Q48 -52 55 -47 L77 -34 Q65 -49 63 -59 Q62 -68 68 -67 Q74 -66 78 -56 Q93 -60 107 -46 Q128 -25 151 -12 L199 5" fill="#fffefa" w={2.3}/>
 <Pen d="M78 -56 Q80 -43 93 -33 M96 -51 Q97 -40 108 -28 M111 -43 Q113 -33 122 -24 M152 -12 Q143 5 142 26" w={1.7}/></g></g>}</g>;
}
export function Goals({state,frame,title}:Props){
 const n=Math.min(6,state);
 return <Notebook title={title}>{goals.slice(0,n).map((s,i)=><g key={s} opacity={state===8&&i>0?.42:1}>
 {state===8&&i===0&&<Pen d="M126 124 Q335 117 531 122" w={22} c="#f7e3a3"/>}
 <Pen d={`M129 ${99+i*47} l19 -1 1 20 -20 0Z`} w={2} c="#746f64"/>
 {i===n-1&&state<=6?<Writing text={s} x={172} y={122+i*47} size={36} frame={frame+3}/>:<Script x={172} y={122+i*47} size={36}>{s}</Script>}
 {state===8&&i===0&&<Tick x={128} y={106} t={ease(frame,0,8)}/>}</g>)}
 {state===7&&<g stroke="#a66d55"><Pen d="M89 42 v-21 h28 M622 22 h26 v23 M648 341 v22 h-28 M89 340 v22 h28" c="#a66d55" w={3}/></g>}</Notebook>;
}
export function Page({state,title,frame}:Props){
 const resume=state>=5;
 return <Notebook title={title}>
 {resume&&<g><Script x={129} y={126} size={34} c="#73746c">3x + 6 = 15</Script><Script x={130} y={167} size={33} c="#73746c">x = 3</Script><Tick x={257} y={153}/><Pen d="M128 194 q176 3 320 -1" w={1.7} c="#999384"/></g>}
 {state===1&&<Pencil x={445} y={226} r={-9}/>}
 {(state===2||state===3)&&<Writing x={127} y={157} size={49} frame={state===3?200:frame+1} text="Por onde eu começo?"/>}
 {state===4&&<><Writing x={127} y={152} size={46} frame={frame} text="Distributiva"/><Pen d="M134 165 q112 7 211 -2" c={red} w={2} progress={ease(frame,7,18)}/><Script x={380} y={157} size={54} c={red}>?</Script></>}
 {state===5&&<Pencil x={218} y={261}/>}
 {(state===6||state===7||state===8)&&<g><Pen d="M128 251 Q348 244 598 248" c="#f8e7a9" w={29}/><Writing x={132} y={256} frame={state===7?200:frame+2} size={40} text={state===8?'Rever o sinal no parêntese.':'Amanhã, continuar daqui.'}/></g>}
 {state===7&&<><Pen d="M141 288 q-18 28 35 28 m-9 -8 12 8 -12 8" c={red} w={3} progress={ease(frame,0,12)}/><Pen d="M192 316 q83 -3 150 0" c="#b7a25b" w={3}/><Pencil x={347} y={316} r={83}/></>}
 </Notebook>;
}
export function Exercise({state,frame,title}:Props){
 const sheet=state>=7;
 return <Notebook title={title}>
 {state>0&&<><Script x={129} y={127} size={42}>3(x + 2) = 15</Script>{state===1&&<Pen d="M133 185 q81 -4 187 -1" c="#b8af9e" w={2}/>}</>}
 {state===2&&<Writing text="3x + 2 = 15" x={151} y={196} frame={frame} size={43}/>}
 {(state===3||state===4||sheet)&&<g><Script x={151} y={196} size={42} c="#715d58">3x + 2 = 15</Script>
 {(state===3||state===4||state===11)&&<Pen d="M236 202 q13 4 43 -1" c={red} w={4} progress={ease(frame,0,7)}/>}
 {state>=8&&<Pen d="M140 184 q95 4 209 -4" c={red} w={3} progress={state===8?ease(frame,0,10):1}/>}
 {(state===3||state===4||state===11)&&<Script x={381} y={197} size={33} c={red}>e o segundo termo?</Script>}</g>}
 {state===4&&<><Pen d="M140 102 Q145 66 183 99 M140 100 Q185 53 230 100" c="#ad8959" w={2.4} progress={ease(frame,0,16)}/><Script x={155} y={269} size={39}>3 · x + 3 · 2</Script></>}
 {state>=5&&<g>{state===10&&<Pen d="M143 246 q94 -8 210 -1" c="#f5e1a5" w={28}/>}{state===5?<Writing text="3x + 6 = 15" x={151} y={255} size={42} frame={frame}/>:<Script x={151} y={255} size={42} c={ink}>3x + 6 = 15</Script>}
 {state>=6&&<>{state===6?<Writing text="x = 3" x={155} y={320} size={45} frame={frame}/>:<Script x={155} y={320} size={45}>x = 3</Script>}<Tick x={271} y={302} t={state===6?ease(frame,0,12):1}/></>}</g>}
 {state>=9&&<g transform="rotate(-5 506 295)"><Script x={497} y={275} size={29} align="middle" c={red}>E se o sinal</Script><Script x={497} y={308} size={30} align="middle" c={red}>for negativo?</Script><Pen d="M413 268 Q434 231 520 240 Q607 244 599 285 Q600 326 508 329 Q414 333 407 292 Q399 273 417 255" c={red} w={state===12?3.6:2} progress={state===9?ease(frame,0,11):1}/></g>}
 {state===0&&<Pencil x={470} y={244} r={12}/>}</Notebook>;
}
export function Comparison({state,title,frame}:Props){
 const focus=state===2,question=state>=4;
 return <g><Pen d="M27 61 Q207 24 357 66 Q524 22 686 51 l3 309 q-191 -22 -330 10 q-132 -25 -326 6Z" fill="#e7c478" w={2.5}/>
 <Pen d="M27 46 Q206 20 357 56 Q516 18 681 38 l4 311 q-165 -16 -327 20 q-143 -31 -326 -5Z" fill={paper} w={3}/>
 <Pen d="M357 57 q-5 149 1 307" w={2.1}/>
 {[0,1].map((side)=><g key={side}>{Array.from({length:7},(_,i)=><Pen key={i} d={`M${54+side*327} ${119+i*31} q128 -11 270 ${side===0?2:-5}`} w={1.3} c="#dadcd6"/>)}</g>)}
 <Script x={67} y={94} size={35}>Primeiras páginas</Script><Script x={385} y={86} size={37}>Agora</Script>
 {state>0&&<g><Script x={74} y={165} size={34}>3x + 2 = 15</Script><Pen d="M70 153 q72 7 150 0" w={2.7} c={red}/><Script x={74} y={228} size={32} c={red}>Qual foi o erro?</Script>
 {focus&&<Pen d="M389 152 q93 -3 186 -1" c="#f4dda0" w={22}/>}<Script x={385} y={160} size={35}>3x + 6 = 15</Script><Script x={391} y={209} size={37}>x = 3</Script><Tick x={486} y={194}/></g>}
 {state===2&&<Pen d="M226 174 C298 210 334 159 380 163 m-9 -6 11 6 -9 7" c={red} w={2.4} progress={ease(frame,0,14)}/>}
 {state===3&&<Script x={387} y={281} size={35} c={green}>Exercício concluído.</Script>}
 {question&&<g><Script x={390} y={271} c={red} size={29}>Ainda por rever:</Script><Script x={392} y={312} c={red} size={33}>o sinal negativo.</Script></g>}</g>;
}
export function Portfolio({state,frame}:Props){
 const sheets=(index:number)=> <g><Pen d="M1 1 Q115 -4 220 2 l3 266 -219 2Z" fill={paper} w={2.4}/><Pen d="M16 63 q80 -3 187 -1" c="#c7c4b7" w={1.6}/><Script x={18} y={42} size={29}>{['Exercício 01','Anotações','O projeto'][index]}</Script>
 {index===0?<><Script x={21} y={108} size={27}>3(x + 2) = 15</Script><Script x={23} y={153} size={27}>3x + 6 = 15</Script><Script x={22} y={210} size={35}>x = 3</Script><Tick x={115} y={194}/></>:index===1?<><Script x={18} y={101} size={27}>Distributiva</Script><Script x={18} y={146} size={23}>O fator multiplica</Script><Script x={18} y={177} size={23}>cada termo.</Script><Pen d="M20 214 q45 -8 131 -2 M20 230 q52 -4 88 -1" c="#b5b5aa" w={2}/></>:<><Pen d="M21 91 h173 v100 H21Z M32 107 h56 v55 h-56Z M103 109 h67 M102 124 h51 M102 141 h72" w={2}/><Script x={26} y={231} size={27}>Esboço pronto</Script><Tick x={177} y={216}/></>}
 </g>;
 if(state>=4)return <g transform="translate(202 2) scale(1.36)">{sheets(state-4)}</g>;
 const count=state===1?2:3;return <g><Pen d="M35 160 q-3 -11 11 -12 l134 -1 29 23 416 -5 q19 -1 18 18 l-3 200 -594 8Z" fill="#e9c57b" w={3}/>
 {Array.from({length:count},(_,i)=><g key={i} transform={`translate(${state===3?50+i*202:94+i*(state===1?213:139)} ${state===3?40+(i-1)*(i-1)*15:49+i*12}) rotate(${state===3?(i-1)*8:-4+i*4} 110 135)`}>{sheets(i)}</g>)}
 <Pen d="M37 318 Q236 301 643 317 l-1 65 q-254 8 -595 6Z" fill="#e3bd73" w={2.6}/><Script x={343} y={359} align="middle" size={35}>Trabalhos de Lucas</Script></g>;
}

