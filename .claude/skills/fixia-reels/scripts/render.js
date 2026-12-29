// usage: node render.js preview [0.3,0.75]  -> preview.jpg, one frame per beat at each fraction
//        node render.js full                -> reel.mp4 (resumable: rerun after a timeout; delete frames/ after any edit)
const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path'),{execFileSync:x}=require('child_process');
const D=process.cwd(),[,,mode,arg='0.75']=process.argv,MT={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json'};
const dir=D+(mode=='full'?'/frames':'/prev');if(mode!='full')fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
const srv=http.createServer((q,r)=>{const f=path.join(D,path.normalize(decodeURIComponent(q.url.split('?')[0])));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':MT[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(0,'127.0.0.1',async()=>{
 const TL=JSON.parse(fs.readFileSync('timeline.json')),L=TL.at(-1),F=Math.round((L.t+L.d)*30),N=mode=='full'?4:1;
 await Promise.all([...Array(N).keys()].map(async w=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('ERROR',e.message));await p.goto(`http://127.0.0.1:${srv.address().port}/index.html`);await p.waitForFunction('window.ready',null,{timeout:60000});
  const shot=async(t,o,q)=>{await p.evaluate(t=>frame(t),t);await p.screenshot({path:o+'.t',type:'jpeg',quality:q});fs.renameSync(o+'.t',o)};
  if(mode!='full'){let i=0;for(const b of TL)for(const k of arg.split(','))await shot(b.t+b.d*k,`${dir}/${String(i++).padStart(3,'0')}.jpg`,85)}
  else for(let f=w;f<F;f+=N){const o=`${dir}/${String(f).padStart(5,'0')}.jpg`;if(!fs.existsSync(o))await shot(f/30,o,94)}
  await b.close()}));srv.close();
 if(mode!='full')x('montage',[...fs.readdirSync(dir).sort().map(f=>dir+'/'+f),'-resize','360x','-tile','7x','-geometry','+4+4','preview.jpg']);
 else x('ffmpeg',['-y','-loglevel','error','-framerate','30','-i',dir+'/%05d.jpg','-i','audio.wav','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','loudnorm=I=-14:TP=-1.5:LRA=6','-ar','44100','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','reel.mp4']);
 console.log('done')});
