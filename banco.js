/* Login e dados do Bunker. Os cards vêm ao vivo da tabela pages; copy e briefing de cada AD, da tabela bunker_dados. */
{
const L=window.BunkerLive,LOCAL=/^(localhost|127\.)/.test(location.hostname);
const DONOS=['edson.junior@shippingcaps.com','thepriorylegz@gmail.com'];
const h=location.hash;
// endereços da versão antiga e links de e-mail continuam funcionando
if(/^#\/./.test(h)||/access_token=|type=|error=/.test(h)||/[?&](demo|code|token_hash)\b/.test(location.search))location.replace('antigo/'+location.search+h);

const id=u=>((u||'').match(/\/(?:d|folders)\/([\w-]+)/)||[])[1]||'';
const NIC={'Disfunção erétil':'ED','Zumbido no Ouvido':'Zumbido','Prosperidade / Religioso':'Prosperidade'};
const ABR={JAN:1,FEV:2,MAR:3,ABR:4,MAI:5,JUN:6,JUL:7,AGO:8,SET:9,OUT:10,NOV:11,DEZ:12};
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

// junta o que está guardado com os cards de agora: card novo entra, card apagado sai
function junta(D,P){
 const por=new Map(P.map(p=>[p.id,p])),vivos=new Set(),raiz=p=>por.has(p.parent)?raiz(por.get(p.parent)):p;
 for(const p of P){vivos.add(id(p.docs));vivos.add(id(p.drive))}
 vivos.delete('');
 const vale=u=>u&&vivos.has(id(u))?u:undefined,tem=new Set();
 for(const n of D){
  for(const k of['lotes','clusters','internos'])n[k]=n[k].filter(x=>{x.copy=vale(x.copy);x.edicao=vale(x.edicao);return x.copy||x.edicao});
  n.dtc=n.dtc.filter(x=>vale(x.d));n.inserts=n.inserts.filter(x=>vale(x.g));n.microleads=(n.microleads||[]).filter(x=>vale(x.d));
  for(const k of['lotes','clusters','internos'])for(const x of n[k]){tem.add(id(x.copy));tem.add(id(x.edicao))}
  for(const x of n.dtc)tem.add(id(x.d));for(const x of n.inserts)tem.add(id(x.g));for(const x of n.microleads)tem.add(id(x.d));
 }
 for(const p of P){
  const r=raiz(p),R=(r.title||'').slice(0,2),t=p.title||'';
  if(r===p||!/^0[1-7]$/.test(R)||!p.offer)continue;
  const u=R==='05'?p.drive:p.docs;if(!u||tem.has(id(u)))continue;tem.add(id(u));
  const nm=NIC[p.offer]||p.offer;let n=D.find(x=>x.name===nm);
  if(!n)D.push(n={id:slug(nm),name:nm,lotes:[],clusters:[],internos:[],inserts:[],dtc:[],microleads:[]});
  const q=/EDIÇÃO/i.test(t)?'edicao':'copy',lt=(t.match(/LOTE (\d+)/i)||[])[1],em=p.dueDate||(p.created||'').slice(0,10);
  const poe=(k,c,v,novo)=>{let x=n[k].find(x=>x[c]===v&&!x[q]);if(!x)n[k].unshift(x={[c]:v,...novo});x[q]=u};
  if(R==='01'||R==='02'){
   if(/^(CLUSTER|HALL)/i.test(t)){const m=Object.keys(ABR).find(a=>new RegExp('· *'+a,'i').test(t));poe('clusters','m',/HALL/i.test(t)?0:ABR[m]||+em.slice(5,7),{})}
   else{const m=(t.split('·').pop().toUpperCase().match(/[A-Z]{3}/g)||[]).map(a=>ABR[a]).filter(Boolean);
    poe('lotes','n',lt||'00',{m:t.includes('·')&&m.length?[...new Set(m)]:[+em.slice(5,7)],ads:[],em})}
  }else if(R==='03'||R==='04')poe('internos','n',lt||'00',{});
  else if(R==='05'){const c=(t.match(/(\d+) inserts/)||[])[1];n.inserts.push({t:c?'StockFrame':'Validados',q:+c||0,g:u})}
  else if(R==='07')n.microleads.push({t,d:u,g:p.drive,em});
  else n.dtc.unshift({t:/IMAGEM/i.test(t)?'Imagem':/^CLUSTER/i.test(t)?'Cluster':'Vídeo',n:lt||'',d:u,g:p.drive,em});
 }
 for(const n of D){n.microleads.sort((a,b)=>a.t.localeCompare(b.t));n.lotes.sort((a,b)=>(a.spy?1:0)-(b.spy?1:0)||b.n.localeCompare(a.n));n.clusters.sort((a,b)=>(a.m?1:0)-(b.m?1:0)||b.m-a.m)}
 return D;
}
const linha=async k=>{const r=await L.sb.from('bunker_dados').select('dado').eq('chave',k).maybeSingle();if(r.error)throw r.error;if(!r.data)throw Error('sem dado');return r.data.dado};
const erro=x=>/invalid login/i.test(x.message)?'E-mail ou senha não conferem.':/not confirmed/i.test(x.message)?'Falta confirmar o e-mail do convite.':'Não consegui entrar. Tente de novo.';

function entrar(main,ok){
 document.body.classList.add('fora');
 main.innerHTML=`<form class="entra"><h1>Entrar no Bunker</h1><p class="dim">O mesmo e-mail e senha de sempre.</p><label>E-mail<input name="e" type="email" autocomplete="username" required></label><label>Senha<input name="s" type="password" autocomplete="current-password" required></label><p class="erro" role="alert"></p><button class="bt">Entrar</button><a href="antigo/">Esqueci a senha ou tenho um convite</a></form>`;
 const f=main.querySelector('form');
 f.onsubmit=async v=>{v.preventDefault();const b=f.querySelector('button');b.disabled=true;f.querySelector('.erro').textContent='';
  try{await L.signIn(f.e.value.trim(),f.s.value);document.body.classList.remove('fora');ok()}catch(x){b.disabled=false;f.querySelector('.erro').textContent=erro(x)}};
}
window.Banco={
 local:LOCAL,dono:false,
 async abre(main){
  if(LOCAL)return fetch('../_esbo%C3%A7o%20v3%20(28-12)/dados.json').then(r=>r.json()).then(async D=>{const P=await fetch('../_backup%202026-12-28%20(antes%20da%20vers%C3%A3o%20nova)/cards%20do%20banco.json').then(r=>r.json());
   D.forEach(n=>n.dtc.forEach((d,i)=>{if(d.q)d.k=`d-${n.id}-${i}`}));
   return{geral:'https://drive.google.com/',D:junta(D,P.map(p=>({id:p.id,title:p.title,parent:p.parent_id,offer:p.offer,drive:p.drive_url,docs:p.docs_url,dueDate:p.due_date,created:p.created_at})))}});
  if(!L)throw Error('sem banco');
  if(!await L.getSession())await new Promise(ok=>entrar(main,ok));
  main.innerHTML='<p class="carga">Abrindo o Bunker</p>';
  const u=await L.identity();if(!u||!u.invited){main.innerHTML='<p class="carga">Este e-mail não tem convite do Bunker. <button class="link" type="button">Entrar com outro</button></p>';main.querySelector('button').onclick=()=>this.sair();return null}
  this.dono=DONOS.includes((L.me.email||'').toLowerCase());
  const paginas=L.sb.from('pages').select('id,title,parent_id,offer,drive_url,docs_url,due_date,created_at').order('sort_order').range(0,4999).then(r=>{if(r.error)throw r.error;return r.data});
  const[b,P]=await Promise.all([linha('dados').catch(x=>{if(this.dono)return{geral:'',nichos:[]};throw x}),paginas]);
  return{geral:b.geral,D:junta(b.nichos,P.map(p=>({id:p.id,title:p.title,parent:p.parent_id,offer:p.offer,drive:p.drive_url,docs:p.docs_url,dueDate:p.due_date,created:p.created_at})))};
 },
 ads:k=>LOCAL?fetch(`../_esbo%C3%A7o%20v3%20(28-12)/${k==='capas'?k:'ads/'+k}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}):linha(k),
 async sair(){await L.signOut();location.replace(location.pathname)},
 // pacote .json.gz com {chave: dado}, feito por _gerador/pacote.py
 async sobe(arq,diz){
  const j=JSON.parse(await new Response(arq.stream().pipeThrough(new DecompressionStream('gzip'))).text()),K=Object.keys(j);let i=0;
  const vai=async()=>{while(i<K.length){const k=K[i++];const r=await L.sb.from('bunker_dados').upsert({chave:k,dado:j[k],atualizado:new Date().toISOString()});if(r.error)throw r.error;diz(`Gravando ${i} de ${K.length}`)}};
  await Promise.all([vai(),vai(),vai()]);return K.length;
 }
};
}
