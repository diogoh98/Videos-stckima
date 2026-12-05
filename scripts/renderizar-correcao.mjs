// Explicit user-requested assembly: uses the installed Code Engine B painter.
// This is an unreviewed assembly, not an official acceptance/review record.
import fs from 'node:fs';
import path from 'node:path';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {pathToFileURL,fileURLToPath} from 'node:url';
import crypto from 'node:crypto';

const skill=path.resolve(process.env.STICKMAN_SKILL || path.join(path.dirname(fileURLToPath(import.meta.url)),'../.agents/skills/directing-stickman-videos'));
const core=await import(pathToFileURL(path.join(skill,'scripts/autopilot-core.mjs')).href);
const {painter}=await import(pathToFileURL(path.join(skill,'scripts/autopilot-render.mjs')).href);
const {walkLayers}=await import(pathToFileURL(path.join(skill,'scripts/b3-graphics.mjs')).href);
if(process.argv.length<5)throw Error('Uso: node renderizar-correcao.mjs projeto.json pasta_saida mixagem.m4a');
const project=path.resolve(process.argv[2]);
const p=core.loadProject(project);const target=path.resolve(process.argv[3]);
const cache=path.join(target,'cache');fs.mkdirSync(cache,{recursive:true});
const music=path.resolve(process.argv[4]);
if(!fs.existsSync(music))throw Error('Mixagem preliminar não encontrada');
const total=Math.ceil(p.duration*p.fps-1e-6);
const shafile=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const rendererHash=sha(['autopilot-render.mjs','b3-graphics.mjs','b-style-portrait.mjs'].map(f=>core.hashFile(path.join(skill,'scripts',f))).join(':'));
const frame=await painter(p,{boundedAssets:true});const captionIds=p.captions.map((_,i)=>`caption-${i}`);const clips=[];let hits=0;
const state=(v)=>fs.writeFileSync(path.join(target,'checkpoint.json'),JSON.stringify({...v,updated:new Date().toISOString(),project,output:'montagem_com_revisao_audiovisual_pendente'},null,2));
async function encode(first,count,file){
 const part=file+'.partial.mp4';
 const c=spawn(core.FFMPEG,['-v','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size',`${p.width}x${p.height}`,'-framerate',String(p.fps),'-i','pipe:0','-an','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p',part],{stdio:['pipe','ignore','pipe']});
 let err='';c.stderr.on('data',b=>{err=(err+b).slice(-2000)});c.stdin.on('error',()=>{});
 const done=new Promise((res,rej)=>{c.on('error',rej);c.on('close',code=>code===0?res():rej(Error('Falha na codificação: '+err)))});done.catch(()=>{});
 try {for(let i=0;i<count;i++){const t=(first+i)/p.fps;await frame.prepare([t]);if(!c.stdin.write(frame(t,{omitIds:captionIds}).data()))await Promise.race([once(c.stdin,'drain'),done.then(()=>{throw Error('Encoder encerrou antes do fim')})]);}c.stdin.end();await done;fs.renameSync(part,file)}
 catch(e){c.kill();await done.catch(()=>{});throw e}
}
function run(cmd,args){const r=spawnSync(cmd,args,{encoding:'utf8',maxBuffer:4*1024*1024});if(r.error||r.status!==0)throw Error(r.stderr||String(r.error)||'Comando falhou');return r.stdout}
for(let i=0;i<p.shots.length;i++){
 const s=p.shots[i],first=Math.round(s.start*p.fps),last=Math.min(total,i===p.shots.length-1?total:Math.round(s.end*p.fps));if(last<=first)continue;
 const files=new Set(Object.values(core.fontPaths(p)));
 for(const l of walkLayers(s.layers)){if(l.type==='image')files.add(core.mediaPath(p.base,l.path));if(l.type==='pose')files.add(core.mediaPath(p.base,'@b1/character-pose-sheet-v6.png'))}
 const key=sha("portrait-clean-v1:"+JSON.stringify({shot:s,first,last,style:p.style,television:p.television,width:p.width,height:p.height,fps:p.fps,captions:p.captions.filter(c=>c.end>first/p.fps&&c.start<last/p.fps),captionSize:p.captionSize,grid:p.grid,inputs:p.inputs.filter(f=>files.has(f.path)),rendererHash}));
 let clip=path.join(cache,key+'.mp4');const official=path.join(p.base,'output','cache',key+'.mp4');const prior=path.join(p.base,'render','cache',key+'.mp4');
 if(!fs.existsSync(clip)&&fs.existsSync(prior))clip=prior;
 if(!fs.existsSync(clip)&&fs.existsSync(official))clip=official;
 let valid=false;if(fs.existsSync(clip)){try{const meta=core.probe(clip);valid=Number(meta.streams[0].nb_frames)===last-first}catch{}}
 if(valid)hits++;else{clip=path.join(cache,key+'.mp4');state({stage:'rendering',shot:i+1,total:p.shots.length,cache_hits:hits});await encode(first,last-first,clip)}
 clips.push(clip);console.log(JSON.stringify({shot:i+1,total:p.shots.length,cache:valid}));
}
state({stage:'mixing',shot:p.shots.length,total:p.shots.length,cache_hits:hits});
const list=path.join(target,'segments.txt');fs.writeFileSync(list,clips.map(f=>`file '${f.replaceAll("'","'\\''").replaceAll('\\','/')}'`).join('\n')+'\n');
const output=path.join(target,'vertical_limpo.mp4');if(fs.existsSync(output))throw Error('Saída já existe; não foi sobrescrita');
const part=path.join(target,'video.partial.mp4');
run(core.FFMPEG,['-v','error','-y','-f','concat','-safe','0','-i',list,'-i',music,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-t',String(total/p.fps),'-movflags','+faststart',part]);
run(core.FFMPEG,['-v','error','-xerror','-i',part,'-f','null','-']);fs.renameSync(part,output);
function stamp(t,vtt=false){const n=Math.round(t*1000),pad=(x,k=2)=>String(x).padStart(k,'0');return `${pad(Math.floor(n/3600000))}:${pad(Math.floor(n/60000)%60)}:${pad(Math.floor(n/1000)%60)}${vtt?'.':','}${pad(n%1000,3)}`}
fs.writeFileSync(path.join(target,'legendas_pt-BR.srt'),p.captions.map((c,i)=>`${i+1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join('\n'),'utf8');
fs.writeFileSync(path.join(target,'legendas_pt-BR.vtt'),'WEBVTT\n\n'+p.captions.map(c=>`${stamp(c.start,true)} --> ${stamp(c.end,true)}\n${c.text}\n`).join('\n'),'utf8');
const info=core.probe(output);state({stage:'complete',shot:p.shots.length,total:p.shots.length,cache_hits:hits,file:output,sha256:shafile(output),duration:info.format.duration,review:'not_performed'});
console.log(JSON.stringify({status:'complete_unreviewed',output,duration:info.format.duration,cache_hits:hits}));

