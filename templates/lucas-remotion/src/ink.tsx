import React from 'react';
import {Img, staticFile, interpolate, Easing} from 'remotion';

export const ink='#29282b', slate='#666668', red='#b25653', gold='#f2cf67', green='#52816c', blue='#a8c8d7', paper='#fffefa';
export const ease=(frame:number,from=0,to=10)=>interpolate(frame,[from,to],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
export const Pen=({d,c=ink,w=2.8,fill='none',progress=1,...rest}:{d:string,c?:string,w?:number,fill?:string,progress?:number}&React.SVGProps<SVGPathElement>)=><path d={d} fill={fill} stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={progress<1?'1 1':undefined} strokeDashoffset={progress<1?1-progress:undefined} {...rest}/>;
export function Script({x,y,children,size=36,c=ink,align='start',weight=615,...props}:{x:number,y:number,children:React.ReactNode,size?:number,c?:string,align?:'start'|'middle'|'end',weight?:number}&React.SVGProps<SVGTextElement>){
 return <text x={x} y={y} fill={c} textAnchor={align} style={{fontFamily:'Caveat',fontSize:size,fontWeight:weight}} {...props}>{children}</text>;
}
export const Type=({x,y,children,size=18,c=slate,align='start'}:{x:number,y:number,children:React.ReactNode,size?:number,c?:string,align?:'start'|'middle'|'end'})=><text x={x} y={y} textAnchor={align} fill={c} style={{fontFamily:'NotoSans',fontWeight:560,fontSize:size}}>{children}</text>;
export const Tick=({x,y,t=1}:{x:number,y:number,t?:number})=><Pen d={`M ${x} ${y} q 5 5 10 10 q 12 -18 27 -29`} c={green} w={4.2} progress={t}/>;
export function Actor({n,x,y,w,h}:{n:number,x:number,y:number,w:number,h:number}){
 return <foreignObject x={x} y={y} width={w} height={h}><div style={{position:'relative',width:'100%',height:'100%'}}><Img src={staticFile('lucas/'+String(n).padStart(2,'0')+'.png')} style={{width:'100%',height:'100%',objectFit:'contain',display:'block'}}/>
 {n===15&&<svg style={{position:'absolute',inset:0,width:'100%',height:'100%'}} viewBox="0 0 413 391">
 <defs><filter id="bolsa-amarela" colorInterpolationFilters="sRGB"><feColorMatrix values="1 0 0 0 0  .8 .2 0 0 0  -1 1 1 0 0  0 0 0 1 0"/></filter><clipPath id="area-bolsa"><path d="M214 145 H394 V391 H214Z"/></clipPath></defs>
 <image href={staticFile('lucas/15.png')} width="413" height="391" filter="url(#bolsa-amarela)" clipPath="url(#area-bolsa)"/>
 </svg>}</div></foreignObject>;
}
export function Notebook({children,title,tab=true}:{children:React.ReactNode,title?:string,tab?:boolean}){
 return <g><Pen d="M47 33 Q292 23 670 33 L685 397 Q448 409 55 402 Z" fill="#e8cb73" w={2.7}/><Pen d="M50 25 Q356 17 666 26 L677 389 Q383 399 54 392 Z" fill="#f6f3e9" w={1.8}/><Pen d="M49 16 Q330 9 661 18 L672 382 Q398 392 50 384 Z" fill={paper} w={2.8}/>{tab&&<Pen d="M644 17 l-1 43 11 -9 10 6 -1 -40" fill={gold} w={1.4}/>}
 {Array.from({length:8},(_,i)=><Pen key={i} d={`M66 ${96+i*37} Q395 ${92+i*37} 654 ${94+i*37}`} c="#dcded8" w={1.3}/>)}
 <Pen d="M104 40 Q106 194 106 367" c="#e7aaa2" w={1.3}/>
 {Array.from({length:9},(_,i)=><g key={i}><circle cx="65" cy={49+i*37} r="3.8" fill="#918f84"/><Pen d={`M65 ${49+i*37} C27 ${55+i*37} 23 ${33+i*37} 51 ${35+i*37}`} w={2.7}/></g>)}
 {title&&<Script x={126} y={72} size={41}>{title}</Script>}{children}</g>;
}
export const Pencil=({x,y,r=0}:{x:number,y:number,r?:number})=><g transform={`translate(${x} ${y}) rotate(${r})`}><Pen d="M0 0 L9 -23 85 -100 94 -92 18 -16 Z" fill={gold} w={2}/><Pen d="M0 0 l9 -23 9 7 Z" fill="#ead2b3" w={1.5}/><Pen d="M0 0 l4 -10 4 4 Z" fill={ink} w={1}/><Pen d="M80 -94 l9 8 M15 -19 l70 -72" w={1.2}/></g>;
export const Tag=({x,y,children}:{x:number,y:number,children:React.ReactNode})=><g transform={`translate(${x} ${y})`}><Pen d="M0 0 Q70 -5 152 -2 l-2 59 -147 2Z" fill="#fae8ad" w={1.4}/><Script x={76} y={38} align="middle" size={30}>{children}</Script></g>;
