/* Shared E–S encounter effects. HP, timing and rewards belong to the raid. */
(() => {
  'use strict';
  const profiles = {
    slime:  ['#c29aff', 'spit', 560],
    rat:    ['#ffb786', 'bite', 270],
    goblin: ['#b5df83', 'knife', 340],
    guard:  ['#76ebff', 'sword', 490],
    venom:  ['#92ed59', 'mist', 690],
    ogre:   ['#ffa871', 'club', 520],
    chief:  ['#ff635c', 'quake', 740]
  };
  const rankD = {
    orc:     ['#ffb475','cleave', 460],
    wolf:    ['#95caff','claws', 340],
    bandit:  ['#f3d099','twin', 370],
    boar:    ['#ff986b','tusks', 440],
    hyena:   ['#e5c383','snap', 300],
    ghoul:   ['#b6d874','rake', 570],
    imp:     ['#ff7653','cinder', 460],
    spawn:   ['#ad91ff','vortex', 510],
    knight:  ['#8fcbff','cross', 610],
    troll:   ['#c6d79a','punch', 430],
    crusher: ['#ffc871','smash', 700],
    hag:     ['#73edbf','bubbles', 550],
    witch:   ['#c69cff','hex', 720],
    ash:     ['#f9b184','embers', 490],
    warden:  ['#ff7353','eruption', 740]
  };
  const pairs={boss:['spawn','knight'],troll:['troll','crusher'],
               witch:['hag','witch'],wraith:['ash','warden']};
  const kinds = {rat:'rat', goblin:'goblin', skeleton:'guard'};
  // Each path is one timed stroke in the 200 × 120 portrait.
  // Local coordinates are relative to its centre. Mirror actual curves, not the image.
  const mirror = d => [d, [d,-1]];
  const arc = y => 'M-80 '+y+' Q0 '+(y+61)+' 80 '+y;
  const halo = (r,y=8) => 'M0 '+(y-r)+'a'+r+' '+r+' 0 1 1 -1 0';
  const ice = (x,h,w=8) => 'M'+(x-w)+' 52L'+x+' '+(52-h)+' '+(x+w)+' 52';
  const bolt = x => 'M'+x+' -59l-17 29 10 1 -16 22 15 -3 -18 39 27 -30 -13 2 21 -25 -10 -1z';
  const wing = 'M0 28Q-39 12 -87 -39Q-68 9 -40 16L-63 10Q-50 33 -14 32';
  const fang = 'M-51 -31Q-46 7 -18 26L-28 -16';
  const fracture = 'M0 37L-21 23 -28 30 -46 12 -56 15 -74 -4';
  const rune = 'M0 -39L30 8 0 46 -30 8Z M0 -19V34';
  // Tint, duration, body at impact [dx,dy,tilt,zoom], strokes in firing order.
  const signatures = {
    spider: ['#cbdeff',690,[0,6,0,1.14], [
      'M-84 -32L84 54M84 -32L-84 54M0 -56V56M-96 11H96',
      'M0 -7Q10 6 29 -4Q18 5 35 11Q18 14 29 26Q11 17 0 32Q-10 17 -29 26Q-18 14 -35 11Q-18 5 -29 -4Q-10 6 0 -7',
      'M0 -26Q18 -1 60 -20Q38 -1 75 11Q38 20 60 42Q20 24 0 51Q-20 24 -60 42Q-38 20 -75 11Q-38 -1 -60 -20Q-18 -1 0 -26']],
    harpy: ['#ffcb89',480,[13,7,9,1.1],['M-74 -41Q-6 23 66 37','M-58 -44Q10 13 78 20','M-68 -13Q-8 35 53 46']],
    mantis: ['#c2ff69',410,[-12,3,-8,1.12],[...mirror('M-62 -44Q-63 23 45 34Q-37 11 -62 -44')]],
    wisp: ['#81ffe9',650,[9,-7,-6,1.03],['M-88 22C-40 -47 53 57 78 6S-16 -6 0 19',halo(12,16)]],
    gargoyle: ['#ffc08b',640,[0,10,3,1.16],['M-31 -36L-16 37H16L31 -36',...mirror(fracture)]],
    banshee: ['#c6a4ff',760,[0,-6,-2,1.13],[arc(-22),arc(-7),arc(8),arc(24)]],
    cultist: ['#ff567b',570,[-7,-2,-9,1.09],['M-39 30L0 -31 39 30Z','M0 47V-48']],
    cultistLord: ['#ef6cff',830,[0,-8,0,1.08],[halo(41,1),'M-38 -19L0 45 38 -19Z','M0 -41L-37 23H37Z',halo(13,1)]],
    basilisk: ['#d2ff75',420,[12,1,8,1.16],['M-24 -7Q36 6 30 26T50 47M30 26L10 51']],
    basiliskLord: ['#a4ff52',710,[0,1,-1,1.2],[...mirror('M0 -17Q-34 -15 -70 8Q-23 34 0 33'),'M0 -14L7 6 0 32 -7 6Z','M0 8V57']],
    naga: ['#44fbd2',670,[-12,-2,-7,1.06],['M-86 39C-24 79 75 -11 16 -12S-48 53 75 29',arc(14)]],
    nagaLord: ['#8de9ff',800,[8,-6,5,1.11],[...mirror('M-78 46C-10 41 -8 -48 -48 -23S-18 27 39 16'),'M0 -34V51M-12 -23L0 -39 12 -23']],
    lich: ['#c4ddab',610,[6,-5,4,1.05],[ice(-32,52),ice(32,52),ice(0,80)]],
    lichLord: ['#72ffdb',840,[0,-9,-3,1.12],[rune,halo(45,4),...mirror('M-28 24L-67 8 -51 27 -78 32')]],
    minotaur: ['#ffa75a',590,[9,8,4,1.19],[...mirror('M-4 39Q-61 46 -76 -37Q-54 10 -11 15'),arc(21)]],
    golem: ['#ffcd82',730,[-4,11,-4,1.15],['M-23 -38L-28 25 0 40 28 25 23 -38',...mirror('M0 40L-29 45 -41 33 -85 45')]],
    centaur: ['#a6e7ff',470,[14,0,5,1.08],['M-72 -33L64 35 45 10M64 35L34 35','M-32 -34L78 21 56 2M78 21L49 23']],
    wyrm: ['#ff823a',630,[8,4,-5,1.16],['M-14 0Q-60 34 -27 49Q-34 22 4 11','M14 0Q66 30 7 56Q34 34 2 24']],
    specter: ['#9983ff',730,[-16,-1,-6,1.04],['M80 -33C47 35 -18 -16 -52 34Q-65 51 -87 34','M74 -19Q41 13 0 15T-67 49']],
    juggernaut: ['#ffd594',560,[0,5,0,1.23],[...mirror('M-83 -15L-62 31 -15 31 -3 15'),...mirror('M-76 0L-57 44 -8 44')]],
    demon: ['#ff5a40',510,[-9,5,-7,1.13],['M-55 45Q-19 22 -44 -12Q0 6 -9 43','M-10 49Q26 26 0 -10Q61 37 35 51']],
    demonLord: ['#ff558f',730,[7,-4,4,1.14],['M-22 -49L12 49M-45 -33L-32 -5 -8 -2 10 -24 2 -48',...mirror('M0 41Q-40 24 -82 38')]],
    revenant: ['#89efff',560,[16,-2,7,1.08],['M-72 38Q-1 54 69 -43Q29 43 -72 38','M-50 49Q30 51 83 -16']],
    revenantLord: ['#95aaff',750,[-10,0,-5,1.16],[...mirror('M-88 -37L34 44 12 11 38 15'),halo(22,15)]],
    archdemon: ['#ca69ff',680,[4,-5,5,1.14],[halo(37),halo(23),halo(10),'M0 8L-75 38M0 8L73 38']],
    archdemonLord: ['#ff3c68',850,[0,4,2,1.19],[...mirror('M0 41Q-39 17 -67 -42L-57 24 -86 -6 -65 41Z'),bolt(9),arc(15)]],
    wyvern: ['#9ed1ff',520,[14,9,10,1.13],['M-90 -45Q-38 33 82 44Q-22 11 -31 -34','M-71 -48Q-10 19 76 31']],
    hydra: ['#9eff83',760,[0,5,-6,1.15],[...mirror('M-18 8C-46 -49 -88 -4 -53 27L-42 18 -45 42 -67 28'),'M0 -22V40L-13 20M0 40L13 20']],
    griffin: ['#ffe19a',540,[-14,6,-6,1.14],[wing,'M51 -33Q1 11 -45 40M66 -24Q18 14 -33 46M76 -9Q34 23 -10 49']],
    manticore: ['#ec92ff',570,[12,-2,6,1.09],['M-82 22C-77 -56 19 -66 27 3L14 -6 35 31 42 -9 27 3','M34 31L48 49M21 31L23 51M46 22L64 36']],
    ashphoenix: ['#ff9951',810,[0,-10,0,1.12],[...mirror(wing),...mirror('M0 49Q-26 21 -9 -8Q-16 22 -56 -6')]],
    stormdrake: ['#8bceff',610,[6,4,5,1.18],[bolt(-27),bolt(49),'M-72 31L-24 22 -6 39 10 11 22 27 82 21']],
    chimera: ['#a2ffab',540,[-10,5,-9,1.16],[fang,'M22 -16Q73 8 29 44L34 18 6 26']],
    chimeraLord: ['#fbbe5f',740,[10,3,6,1.18],[...mirror(fang),bolt(12),...mirror(fracture)]],
    titan: ['#dcb389',620,[7,10,7,1.18],['M-44 -54L17 38 44 23 -20 -57','M17 38L-36 25 -51 31 -77 16',arc(24)]],
    titanLord: ['#ff8962',850,[0,12,0,1.2],[...mirror('M-38 -59L-28 39 -10 39 -6 -59'),...mirror(fracture),ice(0,63)]],
    dragon: ['#ff763b',710,[-5,6,-4,1.2],[...mirror('M0 -5Q-10 23 -75 44Q-29 53 -9 31'),arc(8),'M0 1V56']],
    dragonLord: ['#ffb64a',870,[0,7,0,1.24],[halo(14,2),...mirror('M-6 -7Q-16 25 -85 50L-36 41 -54 56 -7 46'),...mirror('M-3 0L-15 55')]],
    s_ant_reaper: ['#dd80ff',430,[17,4,8,1.13],[...mirror('M-83 -45Q-77 37 46 29L-13 16 -8 7 -47 1Z')]],
    s_ash_archon: ['#ff8847',740,[4,-8,1,1.09],[...[-56,-12,38].map(x=>'M'+x+' -56l29 76 -17 -18 22 40'),arc(19)]],
    s_frost_elf: ['#96fcff',500,[-17,1,-9,1.1],['M79 -38L-52 42 14 -8Z','M62 -46L-70 32 -1 -20Z',ice(-51,33,4)]],
    s_high_orc: ['#ff764d',620,[13,9,9,1.19],['M-59 -59L33 40','M-17 -15Q37 -12 64 -41Q89 4 40 45Z',fracture]],
    s_shadow_knight: ['#9792ff',660,[-8,6,-4,1.21],['M0 -60L8 32 0 51 -8 32Z','M-58 -5Q0 22 58 -5',...mirror('M0 46L-86 15')]],
    s_void_eater: ['#bb81ff',820,[0,-2,0,.89],[...mirror('M-93 36C-9 73 71 -19 12 -21S-30 37 0 8'),halo(31),halo(13)]],
    s_boss_kargan: ['#ff9254',730,[-13,10,-8,1.19],['M56 -53L-40 32M5 -42L50 -3','M-64 4Q-61 37 -21 50L-6 14 -37 -14Z',...mirror(fracture)]],
    s_boss_barr: ['#86dfff',790,[4,8,2,1.14],[-67,67,-42,42,-17,17].map(x=>ice(x,101-Math.abs(x),11))],
    s_boss_kai: ['#ff757d',560,[18,2,9,1.14],['M-86 -27Q-37 51 66 13Q-29 32 -86 -27','M-74 4Q-13 57 86 17','M-15 40L58 -43']],
    s_boss_vel: ['#78caff',580,[-18,2,-9,1.14],['M89 37Q4 57 -58 -21Q-16 43 89 37','M77 14Q-11 21 -43 -36','M52 -41L-34 52']],
    s_boss_igvar: ['#ff305b',750,[0,9,1,1.22],['M0 -59V54','M-5 45L-75 -28 -54 15 0 48 54 15 75 -28Z',...mirror('M-5 31L-65 -50 -34 11')]],
    s_boss_vulkar: ['#ff783b',820,[5,-9,-2,1.16],[arc(13),...mirror('M0 43Q-61 31 -56 -30Q-39 8 -19 8L-26 -36Q4 9 0 43'),bolt(17)]],
    s_boss_steel: ['#d6ebff',810,[0,6,0,1.17],[...mirror('M-81 -39L-20 42 -27 16Z'),...mirror('M-42 -53L-11 45 -11 16Z'),'M-6 -56L0 54 6 -56M-26 -8H26']],
    s_boss_frost: ['#74f4ff',900,[0,-7,0,1.13],[halo(37,4),...[0,60,120].map(a=>['M0 -48V48M-11 -39L0 -28 11 -39M-11 39L0 28 11 39',1,a]),ice(-60,56),ice(60,56)]],
    s_boss_berus: ['#bb70ff',680,[0,5,-3,1.25],[...mirror('M-82 -44Q-95 12 -6 41L-37 9 -29 8 -62 -20Z'),...mirror('M-66 37L-22 -13 -38 38Z'),arc(18)]],
    s_boss_antar: ['#ff4c35',920,[0,8,0,1.26],[...mirror(wing),halo(19,1),...mirror('M-4 -4L-36 54 -7 47'),bolt(8),...mirror(fracture)]]
  };
  function identify(m,rank){
    if(['C','B','A','S'].includes(rank)){
      const lord=m.kind+'Lord';
      const key=m.isBoss && Object.hasOwn(signatures,lord) ? lord : m.kind;
      return Object.hasOwn(signatures,key) ? key : null;
    }
    if(rank==='D'){
      const pair=Object.prototype.hasOwnProperty.call(pairs,m.kind) && pairs[m.kind];
      const id=pair ? pair[Number(!!m.isBoss)] : m.kind;
      return Object.prototype.hasOwnProperty.call(rankD,id) ? id : null;
    }
    if(m.kind==='slime') return m.name==='Ядовитый слизень' ? 'venom' : 'slime';
    if(m.kind==='ogre') return m.isBoss ? 'chief' : 'ogre';
    return Object.hasOwnProperty.call(kinds,m.kind) ? kinds[m.kind] : null;
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let scene = null;
  function current(m){
    return scene && scene.mob===m && scene.art.isConnected && !document.hidden ? scene : null;
  }
  function leave(){
    if(scene){
      interrupt(scene);
      for(const el of scene.parts) el.remove();
      scene.parts.clear();
      scene=null;
    }
  }
  function mount(art,mob,hold,rank='E'){
    leave();
    const id=identify(mob,rank);
    if(!art || !id) return;
    const host=art.closest('.raid-fullbleed');
    if(!host) return;
    const special=signatures[id];
    const [color,move,duration]=special ? [special[0],id,special[1]] : (rank==='E'?profiles:rankD)[id];
    scene={id,rank,art,host,mob,hold,color,move,duration,
      parts:new Set(),hits:0,lastHit:-Infinity,entered:false};
    host.classList.add('e-combat');
    host.style.setProperty('--foe',color);
    art.dataset.foe=id;
    art.dataset.move=move;
    if(rank!=='E') art.classList.add('d-foe');
    if(special) art.classList.add('unique-foe');
    if(mob.isBoss) art.classList.add('e-boss');
  }
  // Particles are event-driven. No frame loop competes with the pose detector.
  function emit(s,parent,cls,frames,duration,delay=0,text=''){
    if(reduced.matches || s.parts.size>=48 || !parent || !parent.animate) return;
    const el=document.createElement('span');
    el.setAttribute('aria-hidden','true');
    el.className='e-fx '+cls;
    el.textContent=text;
    parent.appendChild(el); s.parts.add(el);
    const a=el.animate(frames,{duration,delay,easing:'ease-out',fill:'both'});
    a.onfinish=a.oncancel=()=>{s.parts.delete(el);el.remove();};
  }
  function ring(s,start,end,delay=0){
    emit(s,s.art,'e-ring',[
      {transform:'scale('+start+')',opacity:.95},
      {transform:'scale('+end+')',opacity:0}
    ],540,delay);
  }
  function enter(m){
    const s=current(m);
    if(!s || s.entered) return;
    s.entered=true;
    s.art.classList.add('e-awake');
    ring(s,.14,1.2);
    if(m.isBoss){
      ring(s,.25,1.6,180);
    }
  }
  function burst(s,dead){
    const count=dead?19:7;
    for(let i=0;i<count;i++){
      const theta=i*2.4+s.hits, r=(dead?34:16)+i%5*7;
      const x=Math.round(Math.cos(theta)*r);
      const y=Math.round(Math.sin(theta)*r*.72);
      const fall=s.move==='mist'||s.move==='spit'?-32:24;
      emit(s,s.art,'e-chip',[
        {opacity:0,transform:'scale(.1)'},{offset:.16,opacity:1},
        {opacity:0,transform:'translate('+x+'px,'+(y+(dead?fall:0))+'px) rotate('+i*39+'deg) scale(.25)'}
      ],(dead?600:310)+i%4*43,i%3*22);
    }
  }
  function blade(s,angle,delay=0,enemy=false){
    const tr='rotate('+angle+'deg) ';
    emit(s,s.art,'e-cut'+(enemy?' e-hostile':''),[
      {transform:tr+'translateX(-44%) scaleX(.03)',opacity:0},
      {offset:.29,transform:tr+'scaleX(1)',opacity:1},
      {transform:tr+'translateX(38%) scaleX(.15)',opacity:0}
    ],330,delay);
  }
  function hit(m){
    const s=current(m);
    if(!s) return false;
    const dead=m.hp<=0;
    s.art.classList.toggle('e-weak',!dead && m.hp<=m.maxHp*.25);
    if(s.hold && !dead) return false;
    s.lastHit=performance.now();
    interrupt(s);
    s.hits++;
    s.art.classList.remove('e-attack','e-impact');
    if(!reduced.matches){
      void s.art.offsetWidth;
      s.art.classList.add('e-impact');
      const angle=s.hits%2?-31:31;
      blade(s,angle);
      if(dead){ blade(s,-angle,92); ring(s,.4,1.45,80); }
      burst(s,dead);
      emit(s,s.art,'e-value',[{opacity:1},{transform:'translateY(-24px)',opacity:0}],530,0,'−1');
    }
  }
  function attackD(s){
    const sweep=(a,delay=0)=>blade(s,a,delay,true);
    const wave=(a,b,delay=0)=>ring(s,a,b,delay);
    const trace=(shape,start,peak,end,delay=0)=>emit(s,s.art,'d-'+shape,[
      {opacity:0,transform:start},{offset:.32,opacity:1,transform:peak},
      {opacity:0,transform:end}
    ],s.duration,delay);
    const pos=(x,y,r=0,z=1)=>'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+z+')';
    const spray=(n,up,shape)=>{
      for(let i=0;i<n;i++){
        const x=(i-(n-1)/2)*13;
        trace(shape,pos(0,0,0,.15),pos(x/2,up*14,45*i),pos(x,up*(34+12*(i%3)),100*i,.4),i*19);
      }
    };
    switch(s.move){
      case 'cleave': sweep(36);wave(.15,1.4,95);break;
      case 'claws':
      case 'rake': {
        const fast=s.move==='claws', a=fast?-38:48;
        for(const x of [-14,0,14]){
          trace('scratch',pos(x,-26,a,.1),pos(x,0,a),pos(x+10,25,a,.5),(x+14)*(fast?1:4));
        }
        break;
      }
      case 'twin': sweep(-21);sweep(23,115);break;
      case 'tusks':
        for(const j of [-1,1]) trace('tusk',pos(8*j,36,0,.2),pos(27*j,6,j*16),pos(36*j,-32,j*32));
        break;
      case 'snap':
        for(const j of [-1,1]) trace('teeth',pos(0,32*j,0,j),pos(0,6*j,0,j),pos(0,16*j,0,j));
        break;
      case 'cinder': trace('fire',pos(-14,-12,0,.2),pos(0,0,0,1.2),pos(22,42,0,2));spray(5,1,'spark');break;
      case 'vortex':
        for(let i=0;i<3;i++) trace('spiral',pos(0,0,i*50,1.55),pos(0,0,i*50+90),pos(0,0,i*50+270,.05),i*42);
        break;
      case 'cross': sweep(83);sweep(0,138);wave(.1,1.55,180);break;
      case 'punch': wave(.1,1.4);trace('shock',pos(0,-6,0,.1),pos(0,12),pos(0,20,0,1.65));break;
      case 'smash': wave(.1,1.75);wave(.25,1.7,110);spray(8,-1,'rock');break;
      case 'bubbles': spray(6,-1,'bubble');break;
      case 'hex':
        for(let i=0;i<2;i++) trace('sigil',pos(0,0,i*45,.1),pos(0,0,i*45+90),pos(0,0,i*45+160,1.36),i*60);
        break;
      case 'embers': spray(7,-1,'spark');wave(1.3,.12);break;
      case 'eruption':
        for(const x of [-44,-22,0,22,44]) trace('flame',pos(x,48,0,.2),pos(x,12,x/4),pos(x,-29,x/2,.5),Math.abs(x)*3);
        wave(.2,1.7);wave(.3,1.5,200);break;
    }
  }
  // One transient SVG per attack. The opaque portrait stays beneath the light.
  function signatureAttack(s){
    const [,,[x,y,tilt,zoom],lines]=signatures[s.id];
    const art=s.art, ns='http://www.w3.org/2000/svg';
    const pos=(a,b,r,z)=>'translate('+a+'px,'+b+'px) rotate('+r+'deg) scale('+z+')';
    const img=art.querySelector('img');
    if(img) s.swing=img.animate([
      {transform:'none'},
      {offset:.19,transform:pos(-x*.52,-y*.65,-tilt,.96)},
      {offset:.42,transform:pos(x,y,tilt,zoom)},
      {offset:.68,transform:pos(x*.3,y*.25,tilt*.32,1.035)},
      {transform:'none'}
    ],{duration:s.duration,easing:'ease-in-out'});
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','-100 -60 200 120');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('class','e-fx raid-strokes');
    art.append(svg);
    s.parts.add(svg);
    s.trail=svg;
    lines.forEach((line,i)=>{
      const [d,flip=1,angle=0]=typeof line==='string'?[line]:line;
      const path=document.createElementNS(ns,'path');
      path.setAttribute('d',d);
      path.setAttribute('transform','rotate('+angle+') scale('+flip+' 1)');
      path.setAttribute('pathLength','1');
      path.setAttribute('stroke-dasharray','1 1');
      svg.append(path);
      path.animate([{strokeDashoffset:'1'},{strokeDashoffset:'0'}],{
        duration:s.duration*.29,delay:s.duration*(.10+.33*i/lines.length),
        easing:'ease-out',fill:'both'
      });
    });
    const light=svg.animate([
      {opacity:0,transform:'scale(.7)'},{offset:.28,opacity:1,transform:'scale(.95)'},
      {offset:.65,opacity:.94,transform:'scale(1)'},{opacity:0,transform:'scale(1.19)'}
    ],s.duration);
    light.onfinish=light.oncancel=()=>{
      svg.remove();s.parts.delete(svg);
      if(s.trail===svg) s.trail=null;
    };
  }
  function interrupt(s){
    if(s.swing){s.swing.cancel();s.swing=null;}
    if(s.trail){
      s.parts.delete(s.trail);
      s.trail.remove();
      s.trail=null;
    }
  }
  function attack(m,damage){
    const s=current(m);
    if(!s) return;
    const hp=s.host.querySelector('.raid-player-hp-row');
    if(!reduced.matches){
      emit(s,hp,'e-danger',[{opacity:.85},{opacity:0}],390);
      emit(s,hp,'e-loss',[{opacity:1},{opacity:0,transform:'translateX(9px)'}],600,0,'−'+damage);
    }
    // A confirmed rep takes priority over incoming damage. Keep plank cues clear.
    if(performance.now()-s.lastHit<380) return;
    if(reduced.matches) return;
    interrupt(s);
    s.art.classList.remove('e-impact','e-attack');
    void s.art.offsetWidth;
    s.art.classList.add('e-attack');
    if(signatures[s.id]) return signatureAttack(s);
    if(s.rank==='D') return attackD(s);
    if(s.move==='bite'){
      for(const x of [-1,1]) emit(s,s.art,'e-fang',[
        {opacity:0,transform:'translateY('+x*29+'px) rotate('+x*12+'deg)'},
        {opacity:1,transform:'translateY(0)'},{opacity:0}
      ],s.duration);
    } else if(s.move==='knife'||s.move==='sword'){
      blade(s,s.move==='knife'?22:72,0,true);
    } else if(s.move==='spit'||s.move==='mist'){
      const count=s.move==='mist'?5:1;
      for(let i=0;i<count;i++) emit(s,s.art,'e-orb',[
        {opacity:.92,transform:'scale(.3)'},
        {opacity:0,transform:'translate('+((i-(count-1)/2)*22)+'px,44px) scale('+(count===1?2.6:4)+')'}
      ],s.duration,i*25);
    } else {
      ring(s,.18,1.6);
      if(s.move==='quake'){ ring(s,.3,1.75,114); ring(s,.4,1.8,222); }
    }
  }
  window.VrataRaidE={mount,enter,attack,hit,leave};
})();
