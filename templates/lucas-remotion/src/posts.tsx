import React from 'react';
import {Actor, Pen, Script, Type, ink, gold, green, paper, red, ease} from './ink';

// Three original drawings designed as photographs within Lucas's feed.
function Photograph({which}:{which:number}){
 if(which===2)return <g><Pen d="M13 19 Q135 13 281 20 l-1 151 -265 -1Z" fill="#dce9e9" w={1.8}/><Pen d="M15 123 q25 -18 50 -8 q28 -28 54 0 q20 -14 41 4 q17 -18 47 -10 q26 -20 70 -12 l1 71 -263 -1Z" fill="#fffdf7" c="#96adb4" w={1.8}/>
 <Pen d="M48 139 L171 95 224 40 l12 1 -28 63 44 3 9 7 -72 8 -81 26Z" fill="#faf9f1" w={2.8}/><Pen d="M188 97 l35 -56 11 1 -24 51 Z" fill={gold} w={1.7}/><Pen d="M87 137 l109 -28 M151 121 l9 7 M170 116 l11 7" c="#797d81" w={1.5}/><circle cx={56} cy={52} r={15} fill="#f3ce72"/><Pen d="M29 153 l28 -7 M228 62 l14 -8" c="#a6b9bc" w={1.4}/></g>;
 if(which===3)return <g><Pen d="M15 19 Q142 15 281 20 l-2 150 -263 2Z" fill="#eaf0e7" w={1.8}/><Pen d="M152 161 l2 -113 77 -14 33 15 1 113Z" fill="#f6eada" w={2.4}/><Pen d="M153 48 l78 -13 1 123 M145 162 q64 -4 122 -1" w={2}/>
 {Array.from({length:3},(_,r)=>[0,1].map(c=><Pen key={r+'-'+c} d={`M${167+c*30} ${59+r*28} l15 -2 0 15 -15 2Z`} fill="#cad7d9" w={1.7}/>))}
 <Pen d="M57 81 q-18 -20 -7 -41 q12 -21 38 -11 q17 11 16 27" w={4}/><g transform="rotate(-31 94 103)"><Pen d="M85 58 q-24 4 -22 24 q1 21 21 24 l-2 47 11 5 9 -10 -6 -7 6 -6 -7 -7 2 -23 q24 -11 15 -34 q-6 -15 -27 -13Z" fill={gold} w={3}/><ellipse cx="89" cy="77" rx="10" ry="9" fill="#fbf7df" stroke={ink} strokeWidth="2.3"/></g><Pen d="M37 70 l-11 -6 M40 84 l-13 3" c="#ba9043" w={2.1}/></g>;
 return <g><Pen d="M14 20 Q122 14 281 20 l-1 149 -264 2Z" fill="#f3e8d9" w={1.8}/><Pen d="M174 34 l87 1 -1 73 -86 1Z M216 36 l-1 71 M176 73 l83 -1" fill="#e3eeee" c="#869391" w={1.9}/><Pen d="M19 142 Q137 137 277 142 M42 143 l0 16 M250 142 l2 16" w={2.6}/>
 <Pen d="M55 90 q-2 -6 7 -7 l86 -2 q9 0 11 7 l5 40 q1 8 -8 8 l-94 2 q-7 -1 -7 -9Z" fill="#d7ac73" w={3}/><Pen d="M83 82 l0 -9 q0 -7 8 -7 l22 -1 q8 0 9 7 l0 9 M56 99 q49 10 104 -2" w={2.5}/><Pen d="M101 98 l10 0 0 11 -10 0Z" fill="#f6d572" w={1.6}/>
 <g transform="rotate(-8 196 113)"><Pen d="M171 94 l50 -1 1 41 -51 0Z" fill="#fffdf7" w={2}/><circle cx="181" cy="106" r="4.3" fill="#acc2bc"/><Pen d="M175 119 q4 -9 12 -1 M193 106 l19 0 M192 115 l15 0 M175 125 l35 -1" c="#68736d" w={1.6}/></g></g>;
}
const subtitles=['','Emprego novo','Em viagem','Primeiro apartamento'];
const bylines=['','Um antigo colega','Outro conhecido','Uma terceira pessoa'];
export function Photo({n,x=0,y=0,scale=1,angle=0}:{n:number,x?:number,y?:number,scale?:number,angle?:number}){
 return <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${angle} 148 110)`}><Pen d="M4 6 Q154 1 291 5 l2 223 -286 4Z" fill="#e7e5db" c="#b7b4a7" w={1.4}/><Pen d="M0 0 Q150 -3 288 1 l2 221 -287 5Z" fill={paper} w={2.5}/><Photograph which={n}/><Script x={148} y={207} align="middle" size={31}>{subtitles[n]}</Script></g>;
}
export function Posts({state,frame,actor,title}:{state:number,frame:number,actor:number,title:string}){
 const moving=[4,6,7,8].includes(state); const active=moving?1+(Math.floor(frame/65)+state)%3:state===5?1:state;
 const t=ease(frame,0,8);
 return <g><Script x={237} y={116} size={56}>{title}</Script>
 {moving&&<Photo n={active%3+1} x={266} y={151} scale={1.51} angle={5}/>}
 <Photo n={active} x={225+(1-t)*22} y={145} scale={1.58} angle={-2}/>
 <Actor n={actor} x={724} y={151} w={386} h={374}/>
 {actor===9&&<svg x={724} y={151} width={386} height={374} viewBox="33 55 389 357">
 <g transform="matrix(.323 -.083 .081 .315 49 210)">
 <path d="M0 0 h295 v512 H0Z" fill={paper}/>
 <g transform="translate(6 16) scale(.95)"><Photograph which={active}/><Script x={145} y={210} size={35} align="middle">{subtitles[active]}</Script></g>
 <Pen d="M21 255 q102 -3 245 0 M21 276 h151" c="#b6b7af" w={5}/>
 <g transform="translate(23 319) scale(.68)"><Photograph which={active%3+1}/></g>
 </g></svg>}
 </g>;
}
export function Montage({state,actor,title,frame}:{state:number,actor:number,title:string,frame:number}){
 const stacked=state===4;const amt=state>=3?3:state;
 const settled=(i:number)=>640-(amt*348-22)/2+i*348;
 const blend=ease(frame,0,15);
 const photoX=(i:number)=>{
   if(stacked)return (127+i*348)*(1-blend)+(166+i*91)*blend;
   if(state===5)return (166+i*91)*(1-blend)+settled(i)*blend;
   const previous=amt>1&&i<amt-1?settled(i)+174:settled(i)+22;
   return previous*(1-blend)+settled(i)*blend;
 };
 if(state===0)return <g><Actor n={actor} x={414} y={156} w={452} h={366}/><Script x={640} y={107} align="middle" size={54}>{title}</Script></g>;
 return <g><Script x={stacked?282:640} y={122} align={stacked?'start':'middle'} size={55}>{title}</Script>
 {[1,2,3].slice(0,amt).map((n,i)=><g key={n} opacity={n===amt&&!stacked&&state!==5?0.25+.75*ease(frame,0,6):1}><Photo n={n} x={photoX(i)} y={stacked?162+i*39:192} scale={stacked?1.16:1.12} angle={stacked?-12+7*i:[-3,2,-1][i]}/>{!stacked&&<Script x={photoX(i)+163} y={500} align="middle" size={29} c="#666762">{bylines[n]}</Script>}</g>)}
 {stacked&&<g opacity={ease(frame,8,18)}><Actor n={actor} x={785} y={164} w={362} h={348}/></g>}</g>;
}
export function Fantasy({state,title}:{state:number,title:string}){
 const items=['Dinheiro','Tempo livre','Carreira encaminhada','Uma vida interessante'];
 return <g><Actor n={12} x={208} y={163} w={425} h={355}/><Script x={584} y={125} size={52}>{title}</Script>
 <Pen d="M588 228 Q601 170 673 186 Q708 145 768 173 Q837 142 888 172 Q967 146 997 202 Q1077 207 1064 267 Q1119 309 1072 356 Q1099 417 1037 443 Q1008 495 934 471 Q873 501 816 477 Q741 501 698 453 Q630 451 630 405" c="#81796b" w={2.7} fill="#fffcf3"/>
 <circle cx="604" cy="375" r="11" fill="#fffaf0" stroke="#81796b" strokeWidth="2"/><circle cx="582" cy="392" r="5" fill="#fffaf0" stroke="#81796b" strokeWidth="2"/>
 <g transform="translate(699 257)"><Pen d="M-26 11 C-30 -35 25 -45 35 -5 C46 34 0 49 -18 32 Q-24 21 -26 11Z" fill="#fffdf6"/><Pen d="M-24 -2 q4 -23 25 -21 q17 -11 31 5 M-12 5 l3 -2 M15 1 l3 1 M-5 16 q9 7 18 -2 M7 40 q-2 28 1 63 M6 57 l-21 30 -18 -7 M8 56 l22 19 26 -15 M8 103 l-20 52 -12 0 M8 103 l23 49 13 -1" w={2.7}/><Pen d="M4 40 l8 -1 3 9 -5 18 -6 -17Z" fill={gold} w={1.5}/></g>
 {items.slice(0,state===3?4:state).map((v,i)=><Script key={v} x={911} y={237+i*59} size={33} align="middle">{v}</Script>)}
 {state===0&&<Script x={900} y={329} align="middle" size={41}>Da minha idade…</Script>}</g>;
}
