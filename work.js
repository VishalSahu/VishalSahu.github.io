const work = [
  ['plum','Plum Ordering','Food ordering & payments',
   'Dunn Brothers is one of three branded releases of Plum Ordering. Customers can choose a pickup time, find a nearby store and customize a drink.',
   'I built the shared menu screens so stores can adjust prices, options and availability without waiting for a new Android release.',
   'com.plum.ordering.dbc'],
  ['stores','Store onboarding','Flutter & Firebase · Internal tools',
   'Before a restaurant can take its first order, ANR’s operations team needs to set up the location. I built internal tools in Flutter and Firebase to help the team get new stores ready faster.',
   'The Flutter tools support setup. Once a store opens, my Android work on Plum Ordering and Plum POS supports day-to-day service.'],
  ['sunflower','MySunflower.in','Personal weekend project · Unpaid · AI-assisted',
   'Built outside work hours as an unpaid personal weekend project to explore AI-assisted full-stack development — an online shop for handmade greeting cards and gifts in Roorkee.',
   'Customers can search by occasion, browse hand-painted designs and check delivery availability for their area, including the IIT Roorkee campus.',
   'https://www.mysunflower.in/'],
  ['plant','Plant Ropan','Personal learning contribution · Garden care',
   'An unpaid personal learning contribution outside work hours to Plant Ropan, an Android app for booking a gardener. Customers choose the kind of space they have, from a balcony to a commercial garden, and pick a time for a visit.',
   'The app supports one-time services like pruning and repotting as well as ongoing garden care plans.',
   'com.plantropan.user'],
  ['pos','Plum POS','Restaurant point of sale',
   'I built Android checkout features for restaurant staff, from taking orders and splitting bills to calculating taxes and printing receipts.',
   'When a store loses Wi-Fi, the cashier still needs to keep billing. I used Room to save local state and added retry logic to send pending orders when the connection returns without submitting them twice. I also tuned RecyclerView rendering for large menus on older tablets.'],
  ['sah','Sahayee Captain','Personal learning contribution · Ride management',
   'An unpaid personal learning contribution outside work hours to Sahayee Captain, an Android app that helps drivers manage trips and reach their passengers.',
   'Drivers can check routes, review passenger lists and contact riders from the trip screen. The app offers English and Hindi interfaces.',
   'com.panchpahadies.sahayee'],
  ['fd','FD Ordering','Plum Ordering · Famous Dave’s',
   'I worked on the Famous Dave’s edition of Plum Ordering. Customers can compare nearby locations, check which are open and browse the menu for their pickup store.',
   'A sampler platter shows how the shared menu handles different rules. Customers choose one wing style and can select several sauces. The restaurant controls these choices through its menu settings.',
   'com.plum.ordering.fd&hl=en'],
  ['verlardepizza','Velarde Daiquiris To Go','Plum Ordering · Velarde Pizza',
   'I worked on the Velarde Pizza app, listed on Google Play as Velarde Daiquiris To Go. Customers can browse pickup specials, build a pizza and customize sides.',
   'I used Gradle product flavors to package each brand from the same Android codebase. Velarde has its own branding and menu, while the ordering and checkout code is shared with the other restaurants.',
   'com.plum.ordering.verlardepizza&hl=en'],
  ['wifi','Plum Wifi','Store network utility',
   'I created an Android utility for staff who set up restaurant routers and troubleshoot kiosk connections.',
   'I added QR sharing so people can join Wi-Fi without typing a password. Background checks verify that each terminal is on the right store network.']
];
const projects = document.querySelector('#projects');
const modal = document.querySelector('dialog');
const arrow = '<svg><use href="#arrow"/></svg>';
const src = (id,n) => 'assets/'+id+n+(['plum','plant'].includes(id)?'.jpg':'.png');
const previews = {plum:[1,2],fd:[1,3],verlardepizza:[1,2],sah:[3],plant:[0]};
function cover(id){
  if(id==='sunflower') return '<img loading="lazy" alt="" src="assets/sunflower.jpg">';
  if(id==='stores') return `<svg viewBox="0 0 240 200" stroke="#151513" stroke-width="6" stroke-linejoin="round" fill="#fffaf1">
    <ellipse cx="120" cy="180" rx="105" ry="7" fill="#151513"/>
    <rect x="38" y="55" width="158" height="123" rx="5"/>
    <path d="M60 178v-75h45v75M124 104h53v42h-53z" fill="#b7dcff"/>
    <path d="M85 141h9M133 129l13-13m-3 20 20-20"/>
    <path d="M43 30h148l21 36q-1 32-38 15-19 15-38 0-19 15-38 0-19 15-38 0-37 17-38-15z" fill="#ff581a"/>
    <path d="M60 81V66l13-36h30l-5 36v15q-19 15-38 0M136 81V66l-5-36h30l13 36v15q-19 15-38 0"/>
    <path d="M22 66h190"/><circle cx="189" cy="147" r="33" fill="#151513"/>
    <path d="M173 147l11 11 21-23" stroke="white" fill="none" stroke-width="8"/></svg>`;
  if(id==='pos') return '<span class="receipt">PLUM POS<br>–––––––––––––––<br>Table 04 &nbsp; #018<br><br>2 Latte &nbsp; $8.00<br>1 Bagel &nbsp; $3.00<br>–––––––––––––––<br>TOTAL &nbsp; &nbsp;$11.00<br><strong>PAID</strong></span>';
  if(id==='wifi') return '<svg viewBox="0 0 100 80"><path d="M5 26Q50 -12 95 26M19 41Q50 15 81 41M33 56Q50 41 67 56M46 71Q50 67 54 71"/></svg>';
  return previews[id].map(n=>'<img loading="lazy" alt="" src="'+src(id,n)+'">').join('');
}
const entries = Object.fromEntries(work.map(row=>[row[0],row]));
const studies = {
  plum:{
    focus:'Three restaurant brands, one Android codebase',
    brief:'I built and published Plum Ordering for dine-in and delivery. Each restaurant brand needed a distinct app, and individual stores needed to change their menus while customers were ordering.',
    diagram:'Two ways to change the app',
    flows:[
      ['At build time','Shared Android code','Gradle product flavors','Branded Google Play releases'],
      ['During service','Store updates its menu','Backend configuration','Android menu updates']
    ],
    decisions:[
      ['What stays shared','I kept ordering and payment logic in one codebase. Gradle product flavors package each brand separately, so a new brand can use the existing checkout flow.'],
      ['What each store controls','I built menu screens that read prices, availability and item options from the backend. For example, a Famous Dave’s platter lets a customer pick one wing style and several sauces. Those rules can change independently of the app release.'],
      ['Payments and order status','I integrated Stripe, store gift cards and QR loyalty redemption. I handled payment callbacks and failures, then connected order tracking to Plum POS so customers can see updates from the kitchen.']
    ],
    result:'Dunn Brothers, FD Ordering and Velarde each have their own Google Play listing. Stores can update their menus without shipping a new Android build.'
  },
  pos:{
    focus:'Keeping checkout open when store Wi-Fi drops',
    brief:'I built Android checkout features for restaurant staff, from entering orders and splitting bills to settling payments and printing receipts. The challenge was keeping those workflows responsive on older hardware and unreliable networks.',
    diagram:'How orders move through Plum POS',
    flows:[
      ['Order entry','Customer phone or kiosk','Plum POS','Cashier screen'],
      ['During an outage','Cashier enters an order','Room stores local state','Order waits for sync'],
      ['After reconnection','Pending orders','Retrofit retries','Order sync resumes']
    ],
    decisions:[
      ['Keeping a local copy','Waiting for the server on every order would interrupt billing during a network outage. I used Room to preserve order state locally so the cashier could continue working.'],
      ['Retrying interrupted submissions','The risk on reconnect was sending the same order twice. I worked on retry queues, local state synchronization and custom Retrofit retry logic to avoid duplicate submissions.'],
      ['Keeping the main thread free','I moved database operations and API parsing off the main thread using Kotlin Coroutines. I also tuned RecyclerView rendering and memory use so large menus stayed responsive on lower-spec tablets.']
    ],
    result:'Cashiers can keep billing through Wi-Fi interruptions. Plum POS is part of the wider suite used at 444+ restaurant and retail locations.'
  },
  sunflower:{
    focus:'Personal weekend project · Handmade gifts shop in Roorkee',
    brief:'Built outside work hours as an unpaid personal weekend project with Antigravity to explore AI-assisted full-stack development. Customers shop for handmade gifts in Roorkee, admins manage listings from their phones, and artists fulfill orders through their own portal.',
    steps:['Server validates price','Cashfree PG v3','Signed webhook','Order status update'],
    diagram:'Payment confirmation',
    decisions:[
      ['When a customer leaves for a UPI app','A shopper can pay on mobile and never return to the checkout screen. I added automatic recovery for pending orders, validated prices on the server and verified Cashfree webhook signatures using HMAC.'],
      ['Three roles, one application','I built the storefront, mobile-first admin dashboard and artist portal with Next.js 15 App Router, React 19, TypeScript and Tailwind CSS v4. I used Cloud Firestore Security Rules to control data access by role.'],
      ['From payment to fulfillment','I added real-time inventory and profit tracking, interactive delivery maps with Leaflet, and transactional emails through Resend. I also implemented encrypted Web Push notifications for the PWA with VAPID authentication.'],
      ['Mobile performance','I used incremental static regeneration, WebP thumbnails and edge caching, and deferred hydration of lower-priority components until the browser was idle. I monitored performance with Vercel Speed Insights and reviewed interaction heatmaps in Microsoft Clarity.'],
      ['Local search','I added Schema.org JSON-LD for the shop, products and reviews, included product data for merchant listings and integrated IndexNow.']
    ],
    result:'MySunflower reached the #1 spot on Google for targeted local searches in Roorkee.'
  },
  stores:{
    focus:'Flutter and Firebase tools for operations teams',
    brief:entries.stores[3],steps:['Operations team','Flutter tools','Firebase'],
    diagram:'Internal tools',decisions:[],result:entries.stores[4]
  }
};
const catalog=['plum','fd','verlardepizza','plant','sah','wifi'];
const studySlugs={plum:'plum-ordering',pos:'plum-pos',sunflower:'mysunflower',stores:'store-onboarding'};
const appSlugs={plum:'dunn-brothers',fd:'fd-ordering',verlardepizza:'velarde-pizza',plant:'plant-ropan',sah:'sahayee-captain',wifi:'plum-wifi'};
const screens={
  plum:['Pickup location and time','Drink categories and best sellers','Food menu','Drink size and milk options'],
  fd:['Nearby restaurants','Pickup menu','Barbecue dishes','Wing and sauce options'],
  verlardepizza:['Store location','Pizza menu','Sides and specials','Salad toppings'],
  plant:['Gardening services','Garden care options','Plan details','Available time slots'],
  sah:['Account access','Trip and passenger list','Language selection','Driver profile']
};
const studyUrl=id=>'#work/'+studySlugs[id];
const studyPageUrl=id=>'/work/'+studySlugs[id];
const appUrl=id=>'#apps/'+appSlugs[id];
const appPageUrl=id=>'/apps/'+appSlugs[id];
const playUrl=id=>'https://play.google.com/store/apps/details?id='+entries[id][5];
const appName=id=>id==='plum'?'Dunn Brothers':entries[id][1];
const appType=id=>id==='plum'?'Plum Ordering · Coffee':entries[id][2];
const baseTitle=document.title;
const article=modal.querySelector('article');
function release(id){
  const name=appName(id);
  const row=document.createElement('div');
  row.className='release-row';
  const link=document.createElement('a');
  link.className='release';
  link.href=appPageUrl(id);
  link.setAttribute('aria-haspopup','dialog');
  const icon=screens[id]?'<img width="50" height="50" alt="" loading="lazy" src="assets/'+id+'-icon.'+(['sah','fd'].includes(id)?'jpg':'png')+'">':'<span class="utility">'+cover(id)+'</span>';
  link.innerHTML=icon+'<span>'+name+'<span>'+appType(id)+'</span></span>';
  row.append(link);
  if(screens[id]){
    const play=document.createElement('a');
    play.href=playUrl(id);
    play.target='_blank';
    play.rel='noopener';
    play.className='play';
    play.setAttribute('aria-label',name+' on Google Play');
    play.innerHTML='Google Play '+arrow;
    row.append(play);
  }else link.insertAdjacentHTML('beforeend',arrow);
  return row;
}
function showApp(id){
  const [,,,p,q]=entries[id];
  let media='';
  if(screens[id]){
    const stills=screens[id].map((text,n)=>'<img src="'+src(id,n)+'" alt="'+text+'">').join('');
    media='<a class="pill" href="'+playUrl(id)+'" target="_blank" rel="noopener">Google Play '+arrow+'</a>'+
      '<h3>Screenshot tour</h3><video controls playsinline preload="metadata" aria-label="'+appName(id)+' screenshot tour" src="assets/'+id+'-tour.mp4"></video>'+
      '<div class="gallery">'+stills+'</div>';
  }
  const parent=catalog.slice(0,3).includes(id)?'<a class="project-link" href="'+studyUrl('plum')+'">← Plum Ordering case study</a>':'';
  openProject(appName(id),appType(id),'<p>'+p+'</p><p>'+q+'</p>'+media,parent);
}
function openProject(name,type,content,parent=''){
  document.title=name+' — Vishal Sahu';
  article.innerHTML=parent+'<small>'+type+'</small><h2 id="title">'+name+'</h2>'+content;
  if(location.protocol!=='file:'){
    const copy=document.createElement('button');
    copy.className='copy-link';
    copy.textContent='Copy link';
    copy.setAttribute('aria-live','polite');
    copy.onclick=async()=>{
      const shareUrl=(location.hash.startsWith('#work/')||location.hash.startsWith('#apps/'))?location.origin+'/'+location.hash.slice(1):location.href;
      try{await navigator.clipboard.writeText(shareUrl);copy.textContent='Link copied'}
      catch{const field=document.createElement('input');field.readOnly=true;field.value=shareUrl;field.setAttribute('aria-label','Project URL');copy.replaceWith(field);field.select()}
    };
    article.querySelector('h2').after(copy);
  }
  if(!modal.open)modal.showModal();
  modal.querySelector('.close').focus({preventScroll:true});
  modal.scrollTop=0;
}
function showStudy(id){
  const [,name,type,,,url]=entries[id];
  const s=studies[id];
  const flows=s.flows || [['',...s.steps]];
  const diagram='<figure><figcaption>'+s.diagram+'</figcaption>'+flows.map(([label,...steps])=>
    (label?'<small>'+label+'</small>':'')+'<ol>'+steps.map(step=>'<li>'+step+'</li>').join('')+'</ol>'
  ).join('')+'</figure>';
  const notes=s.decisions.map(([heading,text])=>`<h3>${heading}</h3><p>${text}</p>`).join('');
  const site=id==='sunflower'?`<a class="pill" href="${url}" target="_blank" rel="noopener">Visit website ${arrow}</a><img class="storefront" src="assets/sunflower.jpg" alt="MySunflower storefront with hand-painted greeting cards">`:'';
  openProject(name,type,`<h3>${s.focus}</h3><p>${s.brief}</p>${diagram}${notes}<p class="result">${s.result}</p>${site}`);
  if(id==='plum'){
    article.insertAdjacentHTML('beforeend','<h3>Published editions</h3>');
    article.append(...catalog.slice(0,3).map(release));
  }
}
if(!projects.children.length){
  for(const [id,study] of Object.entries(studies)){
    const card=document.createElement('a');
    card.className='project '+id;
    card.href=studyPageUrl(id);
    card.id=id==='sunflower'?'mysunflower':id;
    card.setAttribute('aria-haspopup','dialog');
    card.innerHTML='<span aria-hidden="true" class="art">'+cover(id)+'</span><span class="label"><span>'+entries[id][1]+'</span>'+arrow+'<span>'+study.focus+'</span></span>';
    projects.append(card);
  }
}
const releasesEl=document.querySelector('#releases');
if(!releasesEl.children.length) releasesEl.append(...catalog.map(release));
function route(){
  const study=Object.keys(studies).find(id=>studyUrl(id)===location.hash);
  const app=catalog.find(id=>appUrl(id)===location.hash);
  if(study)return showStudy(study);
  if(app)return showApp(app);
  if(modal.open)modal.close();
  article.replaceChildren();
  document.title=baseTitle;
}
// Keep normal links bookmarkable and crawlable: static /work/* and /apps/* pages work directly,
// while left-clicks on the home page open the fast in-page dialog.
document.addEventListener('click',event=>{
  const link=event.target.closest('a[aria-haspopup="dialog"], a[href^="#work/"], a[href^="#apps/"], a[href^="/work/"], a[href^="/apps/"]');
  if(!link||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const href=link.getAttribute('href')||'';
  const hash=(href.startsWith('/work/')||href.startsWith('/apps/'))?'#'+href.slice(1):link.hash;
  if(!hash)return;
  event.preventDefault();
  const state={portfolio:true};
  if(modal.open) history.replaceState(history.state,'',hash);
  else history.pushState(state,'',hash);
  route();
});
function dismiss(){
  if(history.state?.portfolio)history.back();
  else{
    const target=location.hash.startsWith('#work/')?'#work':'#apps';
    history.replaceState(null,'',target);
    route();
    document.querySelector(target).scrollIntoView();
  }
}
modal.querySelector('.close').onclick=dismiss;
modal.oncancel=e=>{e.preventDefault();dismiss()};
modal.onclick=e=>{if(e.target===modal)dismiss()};
window.addEventListener('popstate',route);
route();
const modes=document.querySelectorAll('.switch button');
modes.forEach((btn,i)=>btn.onclick=()=>{
  projects.classList.toggle('list',!!i);
  modes.forEach(b=>b.setAttribute('aria-pressed',b===btn));
});
const menu=document.querySelector('#menu');
function toggleMenu(show){
  document.querySelector('nav').classList.toggle('open',show);
  menu.setAttribute('aria-expanded',show);
}
document.addEventListener('click',e=>toggleMenu(menu.contains(e.target)&&menu.getAttribute('aria-expanded')==='false'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
