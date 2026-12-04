const {spawnSync}=require('node:child_process');
const {join}=require('node:path');
const {mkdtempSync,rmSync,existsSync}=require('node:fs');
const {tmpdir}=require('node:os');
const root=__dirname;
const out=join(root,'Lucas_video_completo_v03.mp4');
function run(command,args){
 const result=spawnSync(command,args,{cwd:root,stdio:'inherit'});
 if(result.error)throw result.error;
 if(result.status!==0)throw new Error('Falha na exportação: '+command);
}
if(existsSync(out))throw new Error('Preserve a exportação existente antes de gerar outra com o mesmo nome.');
const temp=mkdtempSync(join(tmpdir(),'lucas-v03-'));
try{
 const picture=join(temp,'imagem.mp4');
 run(process.execPath,[join(root,'node_modules/@remotion/cli/remotion-cli.js'),'render','src/index.ts','LucasCompleto',picture,'--muted','--crf=10','--concurrency=5','--x264-preset=veryfast','--is-production=false']);
 run('ffmpeg',['-v','error','-n','-i',picture,'-i',join(root,'public/mix_v03.wav'),'-map','0:v:0','-map','1:a:0','-vf','scale=in_color_matrix=bt601:out_color_matrix=bt709:in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-crf','16','-preset','medium','-color_range','tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','256k','-movflags','+faststart',out]);
}finally{rmSync(temp,{recursive:true,force:true});}

