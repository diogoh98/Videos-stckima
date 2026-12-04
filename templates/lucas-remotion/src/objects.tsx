import React from 'react';
import {Pen, Script, Type, Tick, Pencil, Tag, Notebook, ink, gold, red, green, slate, paper, ease} from './ink';
type Props={state:number;frame:number;title:string};
export function Browser({state,frame}:Props){
 const count=[1,1,2,3,4,5,6,6,3,4,1,1,1][state],course=state>=10,video=course||state===3||state===4;
 const labels=course?['Aula curta']:['Busca','Indicação','Curso','Vídeo','Outra aba','Mais…'];
 const k=state===11?(frame<17?.6-.24*ease(frame,4,13):.39-.2*ease(frame,21,30)):Math.min(.89,.12+frame/500);
 return <g><Pen d="M47 25 Q350 16 646 25 Q665 25 665 44 l6 293 -632 3 1 -291 q0 -20 7 -24Z" fill="#e7e7e2" w={3}/><Pen d="M60 42 q274 -6 585 0 l4 277 -593 4Z" fill="#fffefb" w={2.4}/>
 {Array.from({length:count},(_,i)=><g key={i}><Pen d={`M${60+i*94} 79 l2 -27 q0 -8 9 -8 l72 0 12 36Z`} w={1.4} fill={i===count-1?'#f8e1a0':'#ebede9'}/><Type x={72+i*94} y={69} size={14}>{labels[i]}</Type></g>)}
 <Pen d="M60 81 Q353 78 645 81" w={1.4}/>
 {video?<g><Pen d="M89 102 l247 -3 1 173 -248 2Z" fill={state===4?'#efe1da':'#e1eae5'} w={2.2}/>
 {course?<><Script x={212} y={159} align="middle" size={32}>3(x + 2)</Script><Pen d="M156 183 q16 -37 40 -6 M156 181 q54 -59 100 -8" c={green} w={2.4}/></>:<><Pen d={state===4?'M128 219 Q161 129 275 154 m-16 -13 18 13 -19 13':'M124 214 Q164 216 186 181 T277 145 m-17 -9 19 10 -14 13'} c={state===4?red:green} w={4}/><Pen d="M119 240 h174" w={1.7} c="#a7aaa1"/></>}
 <Script x={358} y={153} size={34}>{course?'Aula curta':state===3?'Comece por aqui':'Esse caminho…'}</Script>
 <Script x={359} y={202} size={29} c={state===4?red:slate}>{state===4?'já ficou para trás.':course?'Distributiva':'Primeiros passos'}</Script>
 {state===12?<><Tick x={373} y={251}/><Script x={423} y={261} size={30} c={green}>Concluída</Script></>:<><Pen d="M363 248 l227 0" w={5} c="#d6dad4"/><Pen d={`M363 248 l${227*k} 0`} c="#a98646" w={5}/><circle cx={363+227*k} cy={248} r={5} fill={ink}/></>}</g>:<g>
 <Pen d="M90 104 q237 -6 519 0 l-2 40 -516 1Z" w={1.6} c="#817f74" fill="#f5f4ec"/><Type x={110} y={131} size={19}>Curso para começar</Type>
 {state===0?<><Script x={104} y={211} size={39}>Por onde começar?</Script><Pen d="M112 234 q147 -5 242 -1" c="#d1b66b" w={2.5}/></>:<><Script x={105} y={195} size={35}>{state===9?'Mais uma indicação':state>=5?'Caminhos para estudar':'Primeiros passos'}</Script>
 <Pen d="M111 207 l221 -2 M110 217 l158 0" c="#a4a79e" w={1.7}/>
 {state>=2&&<><Script x={107} y={260} size={32} c={state===9?'#96958c':ink}>{state===9?'Primeiro exercício…':'Outra forma de começar'}</Script><Pen d="M112 274 q132 -4 269 0" c="#a4a79e" w={1.7}/></>}</>}
 {state===7&&<Tag x={454} y={208}>Já é noite</Tag>}</g>}
 <Pen d="M36 337 l639 -3 32 31 q-5 12 -31 13 l-654 2 q-16 -3 -8 -14Z" fill="#f0efea" w={2.9}/><Pen d="M278 341 l144 0 7 12 -158 2Z" w={1.4} c="#98998f"/></g>;
}
function ClockFace({x,y,r,minute=0}:{x:number,y:number,r:number,minute?:number}){
 return <g transform={`translate(${x} ${y}) scale(${r/60})`}><path d="M-57 10 C-70 -59 16 -78 48 -37 C90 23 23 86 -34 51 Q-57 35 -57 10Z" fill="#f1cec3" stroke={ink} strokeWidth="3"/><circle r={50} fill={paper} stroke={ink} strokeWidth="2"/>{Array.from({length:12},(_,i)=><Pen key={i} d="M0 -44 v5" transform={`rotate(${i*30})`} w={2.1}/>)}<Pen d="M0 0 l-22 -16" w={3.4}/><Pen d="M0 0 l1 -37" transform={`rotate(${minute})`} w={2.9}/><circle r="4" fill={ink}/></g>;
}
export function Room({state,frame,title}:Props){
 const rang=state===4&&frame<22?Math.sin(frame*1.5)*3:0;
 return <g><Script x={263} y={115} size={53}>{title}</Script><g transform="translate(228 152)">
 <Pen d="M8 330 Q366 334 831 329 M37 327 L39 10 M42 18 Q434 14 804 19" c="#a8a79c" w={2}/>
 <Pen d="M78 33 l162 -2 -1 101 -162 1Z M159 32 v100 M82 87 l154 -1" fill="#e9eff0" w={2.6}/><Pen d="M80 32 q7 38 38 58 l-36 7 M239 32 q-8 40 -34 56 l34 10" fill="#f7e9c4" w={2.2}/>
 <Pen d="M53 173 q37 -10 93 -8 l176 33 43 57 -316 -5Z" fill="#f2e6c9" w={2.6}/><Pen d="M51 207 q122 -8 258 0 l49 38 -308 -2Z" fill="#d5e1dd" w={2.4}/><Pen d="M45 168 q9 -4 14 1 l-1 114 -12 0Z M50 249 l310 -2 1 18 -311 1 M345 264 l1 25 10 -1 2 -24" fill="#d6bda0" w={2.1}/><Pen d="M73 181 q6 -20 57 -16 l38 12 q9 12 -7 16 l-83 -1Z" fill={paper} w={2.1}/>
 <Pen d="M425 143 l78 -3 -3 87 -76 0Z M416 230 l94 -3 -4 15 -95 2Z M423 243 l-11 72 M495 242 l10 70" fill="#dcc7a5" w={3}/>
 <Pen d="M605 211 l126 -2 13 11 -148 3Z M603 223 l-1 89 M731 222 l2 89 M607 244 l117 -2" fill="#ecddc2" w={2.5}/>
 {state>=1&&<g><Pen d="M286 303 q-7 -51 7 -64 q11 -13 28 -9 q35 -1 48 33 l3 37 q-26 17 -86 3Z" fill="#ecd083" w={2.8}/><Pen d="M307 230 q0 -21 19 -20 q14 0 16 22 M298 267 q22 -13 50 -5 l5 32 q-30 11 -54 2Z M367 261 q25 15 18 39 l-12 4" w={2.3}/><Pen d="M304 271 l40 -5 M338 268 l-1 8" w={1.4}/></g>}
 {state>=2&&<g><Pen d="M419 146 q14 -10 25 -10 q13 10 29 0 l25 5 26 33 -19 19 -15 -15 -1 56 q-33 12 -71 -1 l4 -54 -16 20 -19 -11Z" fill="#c7d8dc" w={2.8}/><Pen d="M441 138 q5 19 24 14 l9 -14 M455 156 l-1 70 M434 198 l-5 25 M480 202 l4 19" w={1.7}/></g>}
 {state>=3&&<g transform={`rotate(${rang} 661 177)`}><ClockFace x={665} y={171} r={33} minute={10}/><Pen d="M635 151 q-9 -20 9 -25 l11 7 M680 133 q19 -12 25 9 l-12 8 M647 198 l-8 10 M686 198 l7 9" w={2.7}/>{state===4&&<Pen d="M615 144 l-12 -7 M612 158 l-15 -2 M709 142 l13 -8" c={red} w={2.7}/>}</g>}</g></g>;
}
export function Time({frame}:Props){return <g><ClockFace x={198} y={192} r={115} minute={-31+310*ease(frame,8,52)}/><g transform="translate(335 104) rotate(-4)"><Pen d="M0 0 l315 1 7 194 -318 5Z" fill={paper} w={2.4}/><Script x={22} y={80} size={34}>Por onde eu começo?</Script><Pen d="M25 110 q120 2 245 -1 M26 146 q104 3 248 0" c="#cdcec5" w={1.3}/></g></g>;}
export function Closed({state,title}:Props){return <g transform="translate(60 28) rotate(-5 300 170)"><Pen d="M38 75 l466 -14 23 252 -470 17Z" fill="#c7a557" w={3}/><Pen d="M50 77 l451 -11 20 236 -460 18Z" fill="#faf8ef" w={2}/><Pen d="M34 59 l465 -14 23 246 -469 16Z" fill="#e9c66e" w={3}/><Pen d="M79 60 l20 240 M67 59 l20 240" c="#92723e" w={2}/><Pen d="M185 113 l221 -6 3 78 -218 5Z" fill={paper} w={1.8}/><Script x={301} y={163} align="middle" size={41}>Lucas</Script>{state===1&&<><Pen d="M430 293 l-3 54 15 -8 13 8 3 -57" fill="#bd7463" w={1.7}/><Pen d="M468 328 q66 5 81 -63 m-9 7 9 -10 3 12" c={red} w={2.6}/></>}</g>;}
export function Ledger({state}:Props){return <g><g transform={state===0?"translate(204 39) rotate(-4 170 145)":"translate(70 39) rotate(-4 170 145)"}><Pen d="M0 0 l317 2 3 284 -14 -8 -14 9 -15 -9 -14 9 -14 -8 -14 8 -15 -8 -14 9 -14 -8 -14 9 -14 -8 -14 9 -14 -8 -14 8 -15 -8 -14 9 -14 -8 -14 8 -25 -8Z" fill="#fffdf5" w={2.2}/><Script x={25} y={58} size={37}>{state===2?'Contas do mês':'Conta de Lucas'}</Script><Pen d="M26 76 l254 -2 M204 128 l69 0 M200 175 l70 0 M28 224 l245 -2" w={1.8} c="#a2a093"/><Script x={27} y={135} size={29}>{state===2?"Transporte":"Entradas"}</Script><Script x={27} y={182} size={29}>{state===2?"Despesas da casa":"Saídas"}</Script><Script x={27} y={270} size={29} c={green}>{state===2?'Pagamento registrado':'Saldo disponível'}</Script></g>
 {state>0&&<g transform="translate(368 111) rotate(5 145 103)"><Pen d="M0 0 l270 2 4 211 -269 2Z" fill="#faf2d5" w={2.1}/><Script x={21} y={52} size={33}>{state===2?'Hoje ainda cabe…':'Tentativa anterior'}</Script><Pen d="M24 88 h17 v17 h-17Z M24 128 h17 v17 h-17Z M57 97 h165 M57 136 h116" w={2} c="#8b897b"/><Script x={21} y={190} size={27} c={red}>{state===2?'Um tempo de estudo':'Parei por aqui…'}</Script></g>}</g>;}
export function Message({state,frame}:Props){const dx=state===0&&frame<16?3*Math.sin(frame*1.5):0;return <g transform={`translate(${130+dx} 20) rotate(-3 200 170)`}><Pen d="M37 13 q-17 0 -18 25 l3 284 q0 23 23 22 l312 -2 q24 0 23 -24 l-4 -285 q0 -24 -25 -24Z" fill="#edece5" w={3.6}/><Pen d="M38 46 l317 -4 3 253 -318 6Z" fill={paper} w={2.1}/><Pen d="M155 28 l80 -2 M175 319 l47 0" w={3.2}/><Script x={65} y={99} size={38}>{state===0?'Notificação':state===1?'Mensagem':'Responder'}</Script><Pen d="M65 122 q109 -4 233 -3 l0 67 -196 3 -28 14 4 -17 -15 -1Z" fill="#e1eae4" w={1.8}/><Script x={84} y={165} size={28}>{state===2?'Uma nova conquista':state===1?'Oi, Lucas!':'Uma mensagem'}</Script>{state===2&&<g opacity={ease(frame,0,9)}><Pen d="M111 216 l217 -2 0 65 -15 -7 -201 1Z" fill="#f6e3a6" w={1.8}/><Script x={137} y={254} size={32}>Parabéns!</Script></g>}{state===0&&<Pen d="M3 99 l-17 -8 M2 115 l-17 2 M391 93 l15 -8" c={red} w={3}/>}</g>;}
export function Charge(){return <g><Pen d="M39 259 q84 -2 179 0 l-2 12 -176 0Z M59 271 l0 42 39 -41" fill="#e2cba5" w={2.6}/><g transform="rotate(-8 132 214)"><Pen d="M95 158 q41 -5 77 0 l3 93 -76 3Z" fill="#d8dedb" w={2.7}/><Pen d="M107 171 l54 -1 1 64 -54 2Z" fill="#fbf8e9" w={1.3}/><Pen d="M134 184 l-10 22 10 -2 -3 13 15 -25 -12 2Z" fill={gold} w={1.4}/></g><Pen d="M164 253 q43 64 71 27 q17 -21 15 -54 l-1 -68" w={2.8}/><Pen d="M231 119 l36 -1 0 41 -35 1Z M242 129 l1 8 M254 129 v8" fill="#edede7" w={2}/><Pen d="M374 282 q129 -4 294 -1 M398 281 l-4 75 M642 281 l4 69" w={3.1}/><Pen d="M419 255 q38 -13 79 -5 q43 -9 86 -10 l21 23 q-54 1 -97 11 q-42 -6 -83 1Z" fill="#fff8df" w={2.6}/><Pen d="M498 250 l10 23 M445 259 l34 -4 M523 255 l40 -8" w={1.7}/><Pencil x={568} y={256} r={17}/></g>;}
export function Calendar({state,frame}:Props){
 if(state===11)return <g><ClockFace x={350} y={183} r={109} minute={-12+18*ease(frame,12,75)}/><Script x={350} y={348} align="middle" size={38}>Antes de dormir</Script></g>;
 const marked=state===1?[0,1]:state===2?[0,1,2,3]:state===3?[]:state===4?[0]:state<8?[0,1]:state===10?[0,1,3,4,5]:[0,1,3];
 const x=(i:number)=>95+(i%7)*78, y=(i:number)=>153+Math.floor(i/7)*74;
 return <g><Pen d="M58 42 Q321 29 640 40 l9 302 -582 11Z" fill="#fffdf6" w={2.8}/><Pen d="M61 44 q280 -12 575 -4 l2 49 -574 8Z" fill="#e8ce83" w={2}/><Script x={91} y={78} size={33}>Noites de Lucas</Script>{[0,1,2,3,4,5,6].map((n)=><g key={n}><Type x={x(n)+19} y={127} size={16} align="middle">{['SEG','TER','QUA','QUI','SEX','SÁB','DOM'][n]}</Type><Pen d={`M${x(n)-20} 136 l4 167`} c="#d5d4c9" w={1.2}/></g>)}<Pen d="M78 142 l549 -5 M79 210 l550 -5 M82 284 l547 -4" c="#cecec2" w={1.6}/>
 {marked.map((v,i)=><Tick key={v} x={x(v)+3} y={y(v)+23} t={i===marked.length-1?ease(frame,18,38):1}/>)}
 {state>=5&&<Pen d={`M${x(2)-5} 178 q1 -26 29 -25 q29 4 26 27 q-4 24 -32 22 q-23 -1 -23 -24Z`} c={red} w={state===9?4:2.3}/>}
 {state===7&&<><Pen d="M279 190 Q341 237 226 246 L119 249 m10 -7 -14 7 14 6" c={red} w={3} progress={ease(frame,0,17)}/><Script x={220} y={278} size={27} c={red}>Segunda que vem…</Script></>}
 {state>=8&&<Script x={310} y={267} size={32} c={green}>{state===8?'Voltei.':state===9?'Um dia em branco.':'Continuei.'}</Script>}</g>;
}


