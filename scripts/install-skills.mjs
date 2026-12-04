import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const lock=JSON.parse(fs.readFileSync(path.join(root,'manifests/toolchain.json'),'utf8'));
const rows=JSON.parse(fs.readFileSync(path.join(root,'manifests/skills-files.json'),'utf8'));
const cache=path.join(root,'.cache/upstream-stickman');
function run(cmd,args,cwd=root){
 const r=spawnSync(cmd,args,{cwd,stdio:'inherit'});
 if(r.error)throw r.error;
 if(r.status!==0)throw new Error('Falha: '+cmd);
}
if(!fs.existsSync(path.join(cache,'.git')))run('git',['clone','--no-checkout','--filter=blob:none',lock.upstream,cache]);
run('git',['fetch','origin',lock.revision],cache);
run('git',['checkout','--detach',lock.revision],cache);
let missing=[];
for(const row of rows){
 const target=path.join(root,'.agents/skills',row.skill,row.path);
 if(row.location==='upstream'){
  const source=path.join(cache,lock.skill,row.path);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(source,target);
 }
 if(!fs.existsSync(target)){missing.push(row.skill+'/'+row.path);continue;}
 const sha=crypto.createHash('sha256').update(fs.readFileSync(target)).digest('hex');
 if(sha!==row.sha256)throw new Error('SHA-256 divergente: '+row.skill+'/'+row.path);
}
fs.writeFileSync(path.join(root,'reports/skills-restore.json'),JSON.stringify({missing,verified:rows.length-missing.length,upstream:lock.revision},null,2));
if(missing.length)console.error('Arquivos privados pendentes de restauração. Consulte reports/skills-restore.json.');
run('npm',['ci','--omit=dev'],path.join(root,'.agents/skills/directing-stickman-videos'));
