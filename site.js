{
const $=s=>document.querySelector(s);
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MES=['Hall da Fama','Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const main=$('#conteudo'),MAX=8;
let D=[],aba='lotes',tudo=false,dono='';

const pl=(n,a,b)=>n+' '+(n===1?a:b);
const dia=s=>{const[,m,d]=s.split('-');return +d+' de '+MES[+m].slice(0,3).toLowerCase()+'.'};
const meses=l=>{const m=[...l.m].sort((a,b)=>a-b);return m.map(x=>m.length>2?MES[x].slice(0,3):MES[x]).join(', ')};
const nome=l=>l.spy?'Spy EUA':'Lote '+l.n.replace('b','');
const qtd=l=>l.spy||l.ads.length;
const ext=(u,t,c='')=>u?`<a class="${c}" href="${e(u)}" target="_blank" rel="noopener">${t}</a>`:'';
const docs=(x,v='')=>`<div class="docs">${ext(x.copy,'Copy')}${ext(x.edicao,'Edição')}${v}</div>`;
const n2=x=>String(x).padStart(2,'0');
let GERAL='';
const geralDtc=(n,c='bt')=>ext(n&&n.id==='microdrama'?'':GERAL,'Drive geral dos vídeos',c);
const img=n=>`<span class="foto"><img src="img/${e(n.id)}.webp" alt="" onerror="this.remove()"></span>`;
const nutra=()=>D.filter(n=>n.lotes.length);
const dtc=()=>D.filter(n=>n.dtc.length).sort((a,b)=>b.dtc.length-a.dtc.length||a.name.localeCompare(b.name));
const ul=(x,c='')=>`<ul class="lista ${c}">${x.join('')}</ul>`;
const grade=(x,p,c='')=>`<div class="grade ${c}">${x.map(n=>`<a href="#${p}-${n.id}">${img(n)}<b>${e(n.name)}</b></a>`).join('')}</div>`;
const ficha=(n,volta,txt,h1,sub,corpo)=>`<div class="ficha"><figure>${img(n)}</figure><div><a class="volta" href="${volta}">${txt}</a><h1>${e(h1)}</h1><p class="dim">${sub}</p>${corpo}</div></div>`;

const mil=n=>n.toLocaleString('pt-BR');
function inicio(){
 const a=nutra().reduce((s,n)=>s+n.lotes.reduce((x,l)=>x+qtd(l),0),0)+dtc().reduce((s,n)=>s+n.dtc.reduce((x,d)=>x+(d.q||0),0),0);
 return `<section class="capa"><div class="porta"><img src="img/capa.webp" alt="">${abriu||calmo.matches?'':'<video src="img/cofre.mp4" poster="img/cofre.webp" muted playsinline autoplay preload="auto" aria-hidden="true"></video>'}</div><div class="diz"><h1>Ads validados, com vídeo, copy e briefing</h1><p>${mil(a)} ads em ${new Set([...nutra(),...dtc()]).size} nichos</p><div class="acoes"><a class="bt" href="#nutra">Ver Nutra</a><a class="bt o" href="#dtc">Ver DTC</a></div></div></section><section id="trilhos" aria-label="Ads do Bunker"></section>`;
}
let parado=false,abriu=false;
const calmo=matchMedia('(prefers-reduced-motion:reduce)');
function cofre(){
 const v=$('.porta video');if(!v){abriu=true;return}
 $('.capa').classList.add('abre');$('#trilhos').classList.add('chega');abriu=true;
 v.muted=true;v.onerror=()=>v.remove();v.play().catch(()=>v.remove());
}
async function trilhos(){
 const C=capas=await pega('capas').catch(()=>[]),T=$('#trilhos');if(!T||!C.length)return;
 const card=(c,x)=>`<a href="#${e(c.h)}"${x?' tabindex="-1"':''}><img src="${c.i}" alt="" width="132" height="165"><span>${e(c.t)}<br>AD ${n2(c.n)}</span></a>`;
 T.innerHTML=[0,1,2].map(k=>{const L=C.filter((_,i)=>i%3===k);return `<div class="trilho"><div class="fita">${L.map(c=>card(c)).join('')}<div class="copia2" aria-hidden="true">${L.map(c=>card(c,1)).join('')}</div></div></div>`}).join('')+'<div class="w"><button id="para" type="button"></button></div>';
 const b=$('#para'),p=()=>{T.classList.toggle('parado',parado);b.textContent=parado?'Rodar':'Pausar'};b.onclick=()=>{parado=!parado;p()};p();
 T.querySelectorAll('.fita').forEach(f=>f.getAnimations().forEach(a=>{if(!parado)a.startTime=0}));
}
const telas={
 inicio,
 nutra:()=>`<h1 class="tit">Nutra</h1>${grade(nutra(),'n')}`,
 dtc:()=>`<div class="cima"><h1 class="tit">DTC</h1>${geralDtc()}</div>${grade(dtc(),'d','d')}`,
 inserts:()=>`<h1 class="tit">Inserts</h1>${ul(D.filter(n=>n.inserts.length).sort((a,b)=>a.name.localeCompare(b.name)).map(n=>`<li><h3>${e(n.name)}</h3><span class="dim">${pl(n.inserts.reduce((a,i)=>a+i.q,0),'insert','inserts')}</span><div class="docs">${n.inserts.map(i=>ext(i.g,i.q?'StockFrame':'Validados')).join('')}</div></li>`),'so1')}`
};

function nicho(n){
 const T=[['lotes','Lotes',n.lotes],['clusters','Clusters',n.clusters],['internos','Internos',n.internos],['microleads','Micro leads',n.microleads||[]],['inserts','Inserts',n.inserts]].filter(t=>t[2].length);
 if(!T.some(t=>t[0]===aba))aba='lotes';
 const corpo={
  lotes:()=>ul((tudo?n.lotes:n.lotes.slice(0,MAX)).map(l=>`<li><h3><a href="#l-${n.id}-${l.n}">${nome(l)}</a></h3><span class="dim">${meses(l)}</span>${docs(l,l.q?`<a href="#l-${n.id}-${l.n}">Vídeos</a>`:'')}</li>`))+(!tudo&&n.lotes.length>MAX?`<button class="mais" type="button">Ver os ${n.lotes.length} lotes</button>`:''),
  clusters:()=>ul(n.clusters.map(c=>`<li><h3>${MES[c.m]}</h3><span></span>${docs(c)}</li>`)),
  internos:()=>ul(n.internos.map(l=>`<li><h3>${nome(l)}</h3><span></span>${docs(l)}</li>`)),
  microleads:()=>ul(n.microleads.map(x=>`<li><h3>${e(x.t.split('·').slice(1).join('·').trim()||x.t)}</h3><span class="dim">${x.em?dia(x.em):''}</span><div class="docs">${ext(x.d,'Doc')}${ext(x.g,'Drive')}</div></li>`)),
  inserts:()=>ul(n.inserts.map(i=>`<li><h3>${e(i.t)}</h3><span class="dim">${i.q?i.q+' inserts':''}</span><div class="docs">${ext(i.g,'Drive')}</div></li>`))};
 main.innerHTML=ficha(n,'#nutra','Nutra',n.name,`${pl(n.lotes.length,'lote','lotes')}, ${n.lotes.reduce((a,l)=>a+qtd(l),0)} ads`,
  `<div class="acoes">${ext(n.drive,'Drive geral dos vídeos','bt')}${ext(n.driveE,'Drive das edições','bt o')}</div><div class="abas" role="tablist">${T.map(t=>`<button role="tab" data-a="${t[0]}" aria-selected="${aba===t[0]}">${t[1]}</button>`).join('')}</div><div role="tabpanel">${corpo[aba]()}</div>`);
 main.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{aba=b.dataset.a;const y=scrollY;nicho(n);$('[role=tabpanel]').classList.add('troca');scrollTo(0,y);$(`[data-a=${aba}]`).focus({preventScroll:true})});
 const m=$('.mais');if(m)m.onclick=()=>{tudo=true;nicho(n);main.querySelectorAll('.lista h3 a')[MAX].focus({preventScroll:true})};
}
function nichoDtc(n){
 main.innerHTML=ficha(n,'#dtc','DTC',n.name,pl(n.dtc.length,'Doc','Docs'),`<div class="acoes">${geralDtc(n)}</div><div class="abas" style="min-height:14px"></div>`+ul(n.dtc.map((d,i)=>{const u=`#x-${n.id}-${i}`;return `<li><h3>${d.q?`<a href="${u}">${nomeDtc(d)}</a>`:nomeDtc(d)}</h3><span class="dim">${d.q?pl(d.q,'ad','ads'):dia(d.em)}</span><div class="docs">${d.q?`<a href="${u}">Ver no site</a>`:''}${ext(d.d,'Doc')}${ext(d.g,'Drive')}</div></li>`})));
}
const nomeDtc=d=>e(d.t)+(d.n?', lote '+d.n:'');
const cache={};let capas=null;
const pega=k=>cache[k]??=Banco.ads(k).catch(x=>{delete cache[k];throw x});
let vez=0,espera=null;
const carrega=(...x)=>espera=abreAds(...x);
async function abreAds(k,volta,fn){
 const v=++vez;main.innerHTML='<p class="carga">Abrindo os ads</p>';
 try{const L=await pega(k);if(v===vez)fn(L)}
 catch{if(v===vez)main.innerHTML=`<p class="carga">Não consegui abrir estes ads. <a href="${volta}">Voltar</a></p>`}
}
const tabela=(L,p)=>`<div class="tab"><div class="cab"><span>AD</span><span>Oferta</span><span>Data</span><span>Views</span></div>${L.map(a=>`<a href="#${p}-${a.n}"><b>AD ${n2(a.n)}</b><span>${e(a.o.replace(/ \(.*\)$/,''))}</span><span class="dim">${e(a.d)}</span><span class="dim">${e(a.v)}</span></a>`).join('')}</div>`;

function lote(n,l){
 const topo=L=>ficha(n,'#n-'+n.id,n.name,nome(l),`${meses(l)}, ${pl(qtd(l),'ad','ads')}`,
 `<div class="acoes">${ext(l.copy,'Doc de copy','bt')}${ext(l.edicao,'Doc de edição','bt o')}${ext(n.drive,'Drive geral dos vídeos','bt o')}</div>${L?tabela(L,`a-${n.id}-${l.n}`):'<p class="dim">A lista de ads está no Doc de copy.</p>'}`);
 if(!l.q){main.innerHTML=topo();return}
 carrega(`l-${n.id}-${l.n}`,'#n-'+n.id,L=>main.innerHTML=topo(L));
}
function loteDtc(n,i){
 const d=n.dtc[i];
 carrega(d.k,'#d-'+n.id,L=>main.innerHTML=ficha(n,'#d-'+n.id,n.name+' DTC',nomeDtc(d),pl(L.length,'ad','ads'),
 `<div class="acoes">${ext(d.d,'Doc','bt')}${geralDtc(n,'bt o')}</div>${tabela(L,`b-${n.id}-${i}`)}`));
}

const COR={'#cfe2f3':'curador','#d9ead3':'mestre','#d9d2e9':'visionario','#fff2cc':'guerreiro'};
const neg=t=>e(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>');
function blocos(B){let h='',li=false;
 for(const[k,t,c]of B){if((k==='l')!==li){h+=li?'</ul>':'<ul>';li=!li}
  h+=k==='l'?`<li>${neg(t)}</li>`:k==='h'?`<h4>${neg(t)}</h4>`:`<p${COR[c]?` class="${COR[c]}"`:''}>${neg(t)}</p>`}
 return h+(li?'</ul>':'')}
const legenda='<p class="cores"><span class="curador">Curador</span><span class="mestre">Mestre</span><span class="visionario">Visionário</span><span class="guerreiro">Guerreiro</span></p>';
let lingua='pt';
function player(a){
 if(!a.vid)return `<div class="sem"><p>Este vídeo não está salvo no Drive.</p>${ext(a.bib,'Ver o anúncio','bt')}</div>`;
 const c=(capas||[]).find(c=>c.h===location.hash.slice(1));
 return `<div class="tela"${c?` style="background-image:url(${c.i})"`:''}><iframe src="https://drive.google.com/file/d/${e(a.vid)}/preview" title="Vídeo do AD ${n2(a.n)}" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`;
}
function anuncio(n,L,a,p,volta,txt,doc,geral){
 const i=L.indexOf(a),ant=L[i-1],prox=L[i+1];
 const copia=()=>{const c=a[lingua];return `${c.hook.length?`<h3>Hook</h3>${c.hook.map(t=>`<p>${neg(t)}</p>`).join('')}`:''}<h3>Body</h3>${c.body.map(t=>`<p>${neg(t)}</p>`).join('')||'<p class="dim">Sem copy neste idioma.</p>'}`};
 main.innerHTML=`<div class="topo"><div><a class="volta" href="${volta}">${e(txt)}</a><h1>AD ${n2(a.n)}</h1><p class="dim">${[a.o,a.d,a.v&&a.v+' views'].filter(Boolean).map(e).join(', ')}</p></div>
 <nav class="docs" aria-label="Outros ads">${ant?`<a href="#${p}-${ant.n}">Anterior</a>`:''}${prox?`<a href="#${p}-${prox.n}">Próximo</a>`:''}</nav></div>
 <div class="ad"><section class="vid" aria-label="Vídeo">${player(a)}<div class="docs">${a.vid?ext(`https://drive.google.com/file/d/${a.vid}/view`,'Este vídeo no Drive'):''}${ext(geral,'Drive geral')}${ext(doc,'Doc')}</div></section>
 <section class="copia"><div class="abas" role="tablist"><button role="tab" data-l="pt">Português</button><button role="tab" data-l="en">Original</button></div><div role="tabpanel" id="txt"></div></section>
 <section class="brief"><h2>Briefing</h2>${a.b.map((c,i)=>`<details${i<3?' open':''}><summary>${e(c[0])}</summary><div>${c[0]==='ARQUÉTIPOS'?legenda:''}${blocos(c[1])}</div></details>`).join('')}</section></div>`;
 const pinta=()=>{$('#txt').innerHTML=copia();main.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-selected',b.dataset.l===lingua))};
 main.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lingua=b.dataset.l;pinta();const t=$('#txt');t.classList.remove('troca');t.offsetWidth;t.classList.add('troca')});pinta();
}

function rota(){
 espera=null;const h=location.hash.slice(1)||'inicio';if(h==='conteudo'){main.focus();return}
 vez++;const m=h.match(/^([nldxab])-(.+?)(?:-(\d+b?))?(?:-(\d+))?$/);let on='#nutra',tit='Bunker';
 const n=m&&D.find(x=>x.id===m[2]);
 if(n&&n.id!==dono){aba='lotes';tudo=false;dono=n.id}
 const some=u=>main.innerHTML=`<p class="carga">Esse AD não está neste lote. <a href="${u}">Ver o lote</a></p>`;
 if(n&&'xb'.includes(m[1])&&n.dtc[m[3]]?.q){const i=+m[3],d=n.dtc[i],u=`#x-${n.id}-${i}`;on='#dtc';tit=n.name+' DTC';
  m[1]==='x'?loteDtc(n,i):carrega(d.k,u,L=>{const a=L.find(a=>a.n==m[4]);a?anuncio(n,L,a,`b-${n.id}-${i}`,u,n.name+' DTC, '+nomeDtc(d).toLowerCase(),d.d,n.id==='microdrama'?'':GERAL):some(u)})}
 else if(n&&m[1]==='a'&&n.lotes.some(x=>x.n===m[3]&&x.q)){const l=n.lotes.find(x=>x.n===m[3]),u=`#l-${n.id}-${l.n}`;tit=n.name;
  carrega(`l-${n.id}-${l.n}`,u,L=>{const a=L.find(a=>a.n==m[4]);a?anuncio(n,L,a,`a-${n.id}-${l.n}`,u,n.name+', '+nome(l).toLowerCase(),l.copy,n.drive):some(u)})}
 else if(n&&m[1]==='d'&&n.dtc.length){on='#dtc';nichoDtc(n);tit=n.name+' DTC'}
 else if(n&&n.lotes.length){const l=m[1]==='l'&&n.lotes.find(x=>x.n===m[3]);l?lote(n,l):nicho(n);tit=n.name}
 else{const t=telas[h]?h:'inicio';on='#'+t;main.innerHTML=telas[t]();if(t==='inicio'){espera=trilhos();cofre()}}
 document.querySelectorAll('#nav a').forEach(a=>a.hash===on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 fechaMenu();if($('#busca').open)$('#busca').close();scrollTo(0,0);
}

// Troca de página: a foto do nicho e a capa do ad viajam para o lugar novo
const rolou={};let clicado=null;
history.scrollRestoration='manual';
document.addEventListener('click',v=>{const a=v.target.closest('a[href^="#"]');if(a)clicado=a},true);
const naTela=x=>{const r=x&&x.getBoundingClientRect();return r&&r.width&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
const acha=(h,s)=>[...main.querySelectorAll(`a[href="${h}"] ${s}`)].find(naTela);
function vai(ev){
 const de=new URL(ev.oldURL).hash,para=location.hash;
 if(para==='#conteudo'||de==='#conteudo'){rota();return}
 rolou[de]=scrollY;
 const link=clicado&&clicado.hash===para?clicado:null,volta=!link;clicado=null;
 const troca=async()=>{rota();if(espera)await Promise.race([espera,new Promise(f=>setTimeout(f,500))]);if(volta&&rolou[para])scrollTo(0,rolou[para])};
 if(!document.startViewTransition||calmo.matches){troca();return}
 let f=main.contains(link)&&link.querySelector('.foto,.fita img');if(!naTela(f))f=acha(para,'.foto');
 if(f&&!$('.ficha figure'))f.style.viewTransitionName=f.matches('.foto')?'foto':'video';
 const tinha=!!$('.ficha figure');
 const t=document.startViewTransition(async()=>{await troca();
  if(tinha&&!$('.ficha figure')){const g=acha(de,'.foto');if(g){g.style.viewTransitionName='foto';t.finished.finally(()=>g.style.viewTransitionName='')}}});
 t.ready.catch(()=>{});t.finished.catch(()=>{});
}
// Adianta os ads do link em que o mouse parou, para a página abrir na hora
let mira;
document.addEventListener('pointerover',v=>{const a=v.target.closest('a[href^="#"]');clearTimeout(mira);if(!a)return;
 const m=a.hash.slice(1).match(/^([lxab])-(.+?)-(\d+b?)(?:-\d+)?$/),n=m&&D.find(x=>x.id===m[2]);if(!n)return;
 const k='xb'.includes(m[1])?n.dtc[m[3]]?.q&&n.dtc[m[3]].k:n.lotes.some(l=>l.n===m[3]&&l.q)&&`l-${n.id}-${m[3]}`;
 if(k)mira=setTimeout(()=>pega(k).catch(()=>{}),120)});

const poeMenu=()=>{$('#menu').innerHTML=[['processos','Processos'],['calendario','Calendário'],['controle','Controle'],['equipe','Equipe'],['','Versão antiga']].map(c=>`<a href="antigo/#/${c[0]}">${c[1]}</a>`).join('')+(Banco.dono?'<label class="sobe">Atualizar ads<input id="pacote" type="file" accept=".gz"></label>':'')+(Banco.local?'':'<button id="sair" type="button">Sair</button>')+'<p id="aviso" role="status"></p>';
 if($('#sair'))$('#sair').onclick=()=>Banco.sair();
 if($('#pacote'))$('#pacote').onchange=async v=>{const a=$('#aviso');try{a.textContent='Lendo o pacote';const n=await Banco.sobe(v.target.files[0],t=>a.textContent=t);a.textContent=`Pronto, ${n} gravados. Recarregue a página.`}catch(x){a.textContent='Não gravou: '+(x.message||x)}}};
const fechaMenu=()=>{$('#menu').hidden=true;$('#abreMenu').setAttribute('aria-expanded','false')};
$('#abreMenu').onclick=()=>{const a=$('#menu').hidden;$('#menu').hidden=!a;$('#abreMenu').setAttribute('aria-expanded',a)};
document.addEventListener('click',v=>{if(!v.target.closest('header'))fechaMenu()});
document.addEventListener('keydown',v=>{if(v.key==='Escape')fechaMenu();if((v.metaKey||v.ctrlKey)&&v.key==='k'){v.preventDefault();abre()}});

const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let indice=[];
const abre=()=>{if(!$('#busca').open)$('#busca').showModal();$('#q').focus();procura()};
$('#abreBusca').onclick=abre;$('#fechaBusca').onclick=()=>$('#busca').close();
$('#busca').onclick=v=>{if(v.target.id==='busca'||v.target.closest('a'))$('#busca').close()};
$('#q').oninput=procura;
function procura(){const t=norm($('#q').value).split(/\s+/).filter(Boolean);
 const r=t.length?indice.filter(i=>t.every(p=>i.k.includes(p))).slice(0,20):indice.filter(i=>i.s==='Nutra');
 $('#achados').innerHTML=r.map(i=>`<a href="${i.h}"><span>${e(i.t)}</span><span class="dim">${e(i.s)}</span></a>`).join('')||'<p>Nada com esse nome. Tente o nicho ou o número do AD.</p>'}

Banco.abre(main).then(j=>{if(!j)return;D=j.D;GERAL=j.geral;poeMenu();
 for(const n of nutra())indice.push({t:n.name,s:'Nutra',h:'#n-'+n.id});
 for(const n of dtc())indice.push({t:n.name,s:'DTC',h:'#d-'+n.id});
 for(const n of nutra())for(const l of n.lotes){indice.push({t:n.name+', '+nome(l),s:meses(l),h:`#l-${n.id}-${l.n}`});for(const a of l.ads)indice.push({t:`${n.name}, AD ${a[0]}`,s:a[1],h:l.q?`#a-${n.id}-${l.n}-${parseInt(a[0])}`:`#l-${n.id}-${l.n}`})}
 indice.forEach(i=>i.k=norm(i.t+' '+i.s));
 rota();addEventListener('hashchange',vai)}).catch(()=>main.innerHTML='<p class="carga">Não consegui abrir os dados do Bunker. Recarregue a página.</p>');
}
