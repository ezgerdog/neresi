window.__C={phase:'start',ist:[],tr:[],world:[],q:0,err:0,nom:0};
(async()=>{
const C=window.__C,TOK='MLY|29982208814709521|651ebb993ada1f4ed6fab254904458e1';
const PL=__PLATES__;
const NE='https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';
const rnd=(()=>{let a=7;return()=>{a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296;};})();
const km=(a,b,c,d)=>{const t=Math.PI/180,h=Math.sin((c-a)*t/2)**2+Math.cos(a*t)*Math.cos(c*t)*Math.sin((d-b)*t/2)**2;return 12742*Math.asin(Math.sqrt(h));};
const pip=(x,y,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[x1,y1]=r[i],[x2,y2]=r[j];if((y1>y)!=(y2>y)&&x<(x2-x1)*(y-y1)/(y2-y1)+x1)c=!c;}return c;};
const rings=g=>g.type==='Polygon'?[g.coordinates[0]]:g.coordinates.map(p=>p[0]);
C.phase='load admin1';
const adm=(await (await fetch(NE+'ne_10m_admin_1_states_provinces.geojson')).json()).features.filter(f=>f.properties.adm0_a3==='TUR')
  .map(f=>{const pl=parseInt(String(f.properties.iso_3166_2).slice(3));const rs=rings(f.geometry);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const r of rs)for(const[x,y]of r){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}return{pl,rs,bb:[x0,y0,x1,y1]};});
const prov=(la,lo)=>{for(const p of adm){if(lo<p.bb[0]||lo>p.bb[2]||la<p.bb[1]||la>p.bb[3])continue;if(p.rs.some(r=>pip(lo,la,r)))return p.pl;}return 0;};
C.phase='load places';
const pp=(await (await fetch(NE+'ne_10m_populated_places_simple.geojson')).json()).features.map(f=>f.properties);
// candidates
const I=[];for(let la=40.80;la<41.60;la+=0.015)for(let lo=27.95;lo<29.95;lo+=0.0198)if(prov(la,lo)===34)I.push([la,lo]);
const T=[];for(let la=35.8;la<42.2;la+=0.17)for(let lo=25.6;lo<44.9;lo+=0.2){const p=prov(la,lo);if(p&&p!==34)T.push([la,lo,p]);}
for(const q of pp)if(q.adm0name==='Turkey'){const p=prov(q.latitude,q.longitude);if(p&&p!==34)T.push([q.latitude,q.longitude,p]);}
const big={'United States of America':70,'Russia':40,'Brazil':35,'China':30,'India':35,'Canada':30,'Australia':30,'Mexico':25,'Germany':25,'France':25,'United Kingdom':25,'Japan':25,'Italy':25,'Spain':25,'Argentina':20,'Indonesia':20};
const cap={},W=[];for(const q of pp.filter(q=>q.adm0name!=='Turkey').sort((a,b)=>(b.pop_max||0)-(a.pop_max||0))){const c=q.adm0name,m=big[c]||12;if((cap[c]||0)>=m)continue;cap[c]=(cap[c]||0)+1;W.push([q.latitude+(rnd()-.5)*.012,q.longitude+(rnd()-.5)*.012,q.name,c]);if(W.length>=1700)break;}
C.cand={ist:I.length,tr:T.length,world:W.length};
// mapillary
const yr=x=>new Date(x.captured_at).getFullYear();
const sc=x=>(x.is_pano?2:0)+(yr(x)>=2019?1:yr(x)<2015?-1:0)+(x.quality_score||0.5);
async function q(la,lo,d){C.q++;try{const r=await fetch(`https://graph.mapillary.com/images?access_token=${encodeURIComponent(TOK)}&fields=id,computed_geometry,is_pano,captured_at,quality_score&bbox=${lo-d},${la-d},${lo+d},${la+d}&limit=150`);const j=await r.json();return(j.data||[]).filter(x=>x.computed_geometry);}catch(e){C.err++;return[];}}
function best(c,list,sep){c.sort((a,b)=>sc(b)-sc(a));for(const x of c){const[lo,la]=x.computed_geometry.coordinates;if(list.every(p=>Math.abs(p[1]-la)>0.05||Math.abs(p[2]-lo)>0.05||km(p[1],p[2],la,lo)>=sep))return[x.id,+la.toFixed(5),+lo.toFixed(5),x.is_pano?1:0,yr(x)];}return null;}
async function pool(jobs,n,fn){let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<jobs.length){const k=i++;await fn(jobs[k]);}}));}
// Istanbul labels via Nominatim queue (1 req / 1.1 s)
const nomQ=[];let nomDone=false;
const nomWorker=(async()=>{while(true){if(!nomQ.length){if(nomDone)break;await new Promise(r=>setTimeout(r,500));continue;}const e=nomQ.shift();
  try{const a=(await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${e[1]}&lon=${e[2]}&zoom=16&accept-language=tr`)).json()).address||{};
    let s=a.suburb||a.neighbourhood||a.quarter||a.village||a.hamlet||'';s=s.replace(/ Mahallesi$/,'').replace(/ Köyü$/,'');const t=a.town||a.city_district||a.county||a.city||'';e[3]=s||t;e[4]=t||'İstanbul';}catch(x){}
  C.nom++;await new Promise(r=>setTimeout(r,1100));}})();
C.phase='mapillary ist';
await pool(I,6,async([la,lo])=>{const r=best(await q(la,lo,0.004),C.ist,0.5);if(r){const e=[r[0],r[1],r[2],'','',r[3],r[4]];C.ist.push(e);nomQ.push(e);}});
C.phase='mapillary tr';
await pool(T,6,async([la,lo,p])=>{const r=best(await q(la,lo,0.03),C.tr,4);if(r)C.tr.push([r[0],r[1],r[2],PL[p][0],PL[p][1],r[3],r[4]]);});
C.phase='mapillary world';
await pool(W,6,async([la,lo,n,c])=>{let k=await q(la,lo,0.01);if(!k.length)k=await q(la,lo,0.03);const r=best(k,C.world,3);if(r)C.world.push([r[0],r[1],r[2],n,c,r[3],r[4]]);});
nomDone=true;C.phase='nominatim tail';await nomWorker;C.phase='done';
})().catch(e=>{window.__C.phase='ERROR '+e;});
'started'
