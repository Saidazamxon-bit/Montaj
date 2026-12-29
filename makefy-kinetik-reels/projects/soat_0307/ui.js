// node ui.js -> ui/NNNNN.jpg (telefon ekrani, har kadr)
const R=__dirname,p=require(R+'/../../node_modules/puppeteer-core'),fs=require('fs');
(async()=>{fs.mkdirSync(R+'/ui',{recursive:true});const only=process.argv.slice(2).map(Number);
const run=async(k,K)=>{const b=await p.launch({executablePath:process.env.CHROME,headless:'new',args:['--no-sandbox','--allow-file-access-from-files','--force-color-profile=srgb']});const g=await b.newPage();g.on('pageerror',e=>console.log('ERR',e.message));
await g.setViewport({width:1080,height:2340});await g.goto('file://'+R+'/ui.html',{waitUntil:'networkidle0'});const D=await g.evaluate(async()=>{for(const w of[500,700,800])await document.fonts.load(w+' 40px I');return T.dur});
const L=only.length?only.map(t=>Math.round(t*30)):[...Array(Math.round(D*30)).keys()];
for(let i=k;i<L.length;i+=K){await g.evaluate(t=>ui(t),L[i]/30);await g.screenshot({path:`${R}/ui/${String(L[i]).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}await b.close()};
await Promise.all([0,1,2,3].map(k=>run(k,4)))})()
