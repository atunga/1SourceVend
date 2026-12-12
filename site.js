const $ = selector => document.querySelector(selector);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const menu = $('#menu');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',open);
  $('#nav').classList.toggle('open',open);
}
menu.onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});

// The masks keep each piece aligned with the original wordmark.
document.querySelectorAll('.logo').forEach(logo=>{
  const cuts=[0,36,68,134,162,222,284,314,346];
  cuts.slice(1).forEach((end,i)=>{
    let piece=document.createElement('i');
    piece.style.clipPath='inset(0 '+(100-end/3.46)+(i>=5?'% 32% ':'% 0 ')+cuts[i]/3.46+'%)';
    piece.style.filter=i<5?'brightness(0) invert(1)':'brightness(1.18)';
    logo.append(piece);
  });
  const caption=document.createElement('i');
  caption.style.clipPath='inset(68% 0 0 64%)';
  caption.style.filter='brightness(0) invert(1)';
  logo.append(caption);
  function stock(){
    if(reduce.matches||logo.getAnimations({subtree:true}).length)return;
    [...logo.children].forEach((piece,i)=>piece.animate([
      {transform:'none'},{transform:'translate('+(i-4)*4+'px,'+(i%2?-19:18)+'px)',opacity:.15,offset:.24},
      {transform:'translateY(-3px)',opacity:1,offset:.87},{transform:'none'}
    ],{duration:550,delay:i*61,easing:'ease-in-out'}));
  }
  logo.onpointerenter=stock;
  logo.onfocus=stock;
});

const lineup=[
 ['coil','Coil vending unit','helix-coil-vending-machines'],
 ['locker','Locker unit','locker-vending-machines'],
 ['combo','Combo unit','combination-helix-coil-locker-vending-machines'],
 ['drawer','Drawer unit','drawer-vending-machines'],
 ['scanner','Technician using a QR code scanner in a tool crib','code-scanner-tablet'],
 ['glass','Glassfront unit','glassfront-units']
];
const reveal=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return;
  target.classList.add('visible');
  reveal.unobserve(target);
}),{threshold:.1});
lineup.forEach(([file,alt,url],index)=>{
  const a=document.createElement('a');
  a.href='https://www.1sourcevend.com/'+url+'/';
  a.innerHTML='<img loading="lazy" src="assets/'+file+'.jpg" alt="'+alt+'">';
  a.style.transitionDelay=(index%3)*85+'ms';
  $('.grid').append(a);
  reveal.observe(a);
});
const members={'1.jpg':'AD','2.jpg':'DPA Buying Group','isa.png':'ISA','3.jpg':'GAWDA','4.jpg':'NetPlus Alliance','ibc.png':'IBC'};
for(let n=0;n<3;n++)for(const [file,name] of Object.entries(members)){
  const img=new Image();
  img.src='assets/logo-'+file;
  img.alt=n?'':name;
  $('.track').append(img);
}

// Individual SVG components share a 600 × 500 drawing surface.
const machine=$('#machine');
const rect=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const supplies=[
  '<path fill="#ffba18" d="M3 23h34v5H3zM6 22Q6 6 19 6T34 22Z"/><path d="M17 17V5h6v12M10 21h20" fill="none" stroke="#f28511" stroke-width="3"/>',
  '<path fill="#19a4ec" d="M2 7h36v13l-6 6h-7l-5-9-6 9H7l-5-6Z"/><path d="M2 8h36M7 13h9m9 0h8" stroke="#c2f6ff" stroke-width="3"/>',
  '<path fill="#ed5343" d="M4 5h24v4h6v8H22l-2 12H9l4-11-9-2Z"/><path d="M4 10h8m-3 19h15m5-16h9" stroke="#c4cdd8" stroke-width="4"/>',
  '<path fill="#f3f9ff" d="M7 31 6 21 1 12l4-1 6 6V3h4v10h2V1h4v12h2V3h4v11h2V6h4l-2 16-5 9Z"/><path stroke="#0ba0cf" stroke-width="6" d="M7 28h20"/>',
  '<rect x="3" y="6" width="34" height="23" rx="2" fill="#147fbd"/><path d="M3 10h34M7 22h14" stroke="white" stroke-width="4"/>'
];
function item(x,y,s,i){
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="item">${supplies[i%5]}</g></g>`;
}
let coils='',doors='',inventory='',bins='';
for(let i=0;i<30;i++){
  const x=106+(i%5)*33,y=70+Math.floor(i/5)*48;
  inventory+=item(x,y,.79,[3,4,1,3,4,1,1,3,4,3,4,4,3,1,1][i%15]);
  coils+=`<g transform="translate(${x+16} ${y+17})"><g class="spring"><circle r="14" fill="none" stroke="#acbfce" stroke-width="2" stroke-dasharray="76 12"/><path d="M12 -7 4 2" stroke="#acbfce" stroke-width="2"/></g></g>`;
}
for(let i=0;i<24;i++){
  const row=Math.floor(i/3),x=339+i%3*57,y=64+row*43+(row?25:0),h=row===7?60:row===0?66:41;
  bins+=rect(x,y,55,h,'#475562',2)+rect(x+2,y+2,51,h-4,'#09121b',2);
  inventory+=item(x+8,y+h/2-16,1,i*3+2);
  doors+=`<g transform="translate(${x} ${y})"><g class="door"><rect x="3" y="3" width="49" height="${h-6}" rx="2" stroke="url(#black)" stroke-width="6" fill="#9acfff" fill-opacity=".09"/><path d="M6 6h23L6 ${h-6}Z" fill="#fff" opacity=".12"/>${rect(48,h/2-4,3,8,'#adc5d7')}</g></g>`;
}
machine.innerHTML=`<defs>
<linearGradient id="steel" x2=".4" y2="1"><stop stop-color="#8797a6"/><stop offset=".3" stop-color="#edf0f2"/><stop offset=".65" stop-color="#8997a6"/><stop offset="1" stop-color="#536171"/></linearGradient>
<linearGradient id="black" x2=".3" y2="1"><stop stop-color="#354151"/><stop offset="1" stop-color="#10161f"/></linearGradient>
<radialGradient id="shadow"><stop stop-opacity=".35"/><stop offset="1" stop-opacity="0"/></radialGradient>
</defs>
<ellipse cx="300" cy="459" rx="286" ry="21" fill="url(#shadow)"/>
<g class="cabinet">
${[90,289,342,478].map(x=>rect(x,438,30,20,'#0e141c')).join('')}
<path d="M88 40 57 58v372l31 16" fill="#414d5a"/>
${rect(87,40,239,406,'url(#black)',4)+rect(326,51,196,395,'url(#black)',4)+rect(281,41,44,404,'url(#steel)',2)}
${rect(98,58,181,303,'#060f18',6)+rect(102,64,3,290,'#aeeaff')+rect(271,64,3,290,'#aeeaff')}
${repeat(6,i=>rect(106,105+i*48,164,6,'url(#steel)')+repeat(5,j=>rect(114+j*33,106+i*48,15,4,'#ebf9ff')))}
${rect(108,375,156,41,'#090e15',3)+rect(110,377,152,29,'url(#black)',2)}
<text x="184" y="437" text-anchor="middle" fill="white" font-size="17">1source<tspan fill="#1198cc">vend</tspan></text>
${rect(285,127,36,61,'#10161c',3)+rect(289,211,28,37,'#485360')+repeat(12,i=>rect(291+i%3*8,214+Math.floor(i/3)*8,6,5,'#eff3f7'))+rect(289,262,28,32,'#10151d')+rect(294,270,18,3,'#76828e')}
<g class="screen">${rect(288,131,30,51,'#079ae5',2)+rect(292,137,22,4,'white')+repeat(4,i=>rect(292+i%2*12,149+Math.floor(i/2)*13,10,10,'#cbf1ff',1))}<circle cx="303" cy="198" r="4" fill="#00cb89"/></g>
${bins}</g>${inventory}${coils}${doors}`;
const all=selector=>machine.querySelectorAll(selector);
function restock(){
  machine.getAnimations({subtree:true}).forEach(a=>a.cancel());
  if(reduce.matches)return;
  const play=(el,frames,duration,delay=0)=>el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.22,.7,.25,1)'});
  play($('.cabinet'),[{opacity:0,transform:'translateY(35px)'},{opacity:1,transform:'none'}],450);
  all('.door').forEach((el,i)=>play(el,[
    {opacity:0,transform:'none'},{opacity:1,transform:'none',offset:.1},
    {transform:'skewY(-22deg) scaleX(.08)',offset:.28},
    {transform:'skewY(-22deg) scaleX(.08)',offset:.84},{transform:'none'}
  ],3400+i*45));
  all('.item').forEach((el,i)=>{
    const dir=i<30?-1:1;
    play(el,[{opacity:0,transform:`translate(${dir*315}px,-115px) rotate(${dir*60}deg) scale(1.8)`},
      {opacity:1,transform:`translate(${dir*135}px,-72px) rotate(${dir*23}deg) scale(1.55)`,offset:.38},
      {transform:'translateY(-6px)',offset:.86},{transform:'none'}],680,620+i*42);
  });
  all('.spring').forEach((el,i)=>play(el,[{opacity:0,transform:'rotate(-280deg)'},{opacity:1,transform:'none'}],480,1130+i*42));
  play($('.screen'),[{opacity:0},{opacity:1}],400,4360);
}
const observer=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.intersectionRatio>=.48)){
    observer.disconnect();restock();
  }
},{threshold:.48});
observer.observe(machine);
$('#replay').onclick=()=>{observer.disconnect();restock()};

// Re-arm only after the machine has mostly left the viewport.
const factory = $('.factory');
let readyToShine = true;
const heroObserver = new IntersectionObserver(([entry])=>{
  if(entry.intersectionRatio < .25){
    readyToShine = true;
    factory.classList.remove('shine');
  } else if(readyToShine && entry.intersectionRatio >= .65){
    readyToShine = false;
    if(!reduce.matches) factory.classList.add('shine');
  }
},{threshold:[.25,.65]});
const photo = factory.querySelector('img');
if(photo.complete) heroObserver.observe(factory);
else photo.addEventListener('load',()=>heroObserver.observe(factory),{once:true});
