/* Paint EDU: local brush engine and compact, keyboard-friendly picker. */
(() => {
  'use strict';
  const groups = [
    ['Основні', [['round','Круглий'],['flat','Плоский'],['thin','Тонке перо'],['soft','М’який']]],
    ['Для малювання', [['marker','Маркер'],['calligraphy','Каліграфія'],['watercolor','Акварель'],['crayon','Воскова крейда'],['chalk','Крейда'],['spray','Балончик']]],
    ['Візерунки', [['dots','Крапки'],['dash','Штрихи'],['ribbon','Подвійна лінія'],['stars','Зірочки'],
      ['hearts','Сердечка'],['heartline','Серця-контури'],['kittens','Котики'],['puppies','Собачки'],
      ['bunnies','Зайчики'],['paws','Лапки'],['butterflies','Метелики'],['flowers','Квіточки'],
      ['snowflakes','Сніжинки'],['gifts','Подарунки'],['notes','Нотки'],['sparkles','Іскорки']]]
  ];
  const names=Object.fromEntries(groups.flatMap(([,items])=>items));
  const aliases={normal:'round', square:'flat'};
  const normalize=(type)=>aliases[type] || (Object.hasOwn(names,type)?type:'round');
  const label=(type)=>names[normalize(type)];
  const stampState=new WeakMap(), ribbonState=new WeakMap();
  const tau=2*Math.PI;
  function unit(seed,i) {
    let v=Math.imul(seed^Math.imul(i+1,0x9e3779b9),0x45d9f3b);
    v=Math.imul(v^(v>>>16),0x45d9f3b);
    return ((v^(v>>>16))>>>0)/4294967296;
  }
  function ellipse(ctx,x,y,rx,ry,angle=0){
    ctx.beginPath();ctx.ellipse(x,y,Math.max(.24,rx),Math.max(.24,ry),angle,0,tau);ctx.fill();
  }
  function line(ctx,a,b,w,cap='round',ox=0,oy=0){
    ctx.lineWidth=Math.max(.35,w);ctx.lineCap=cap;ctx.lineJoin='round';
    ctx.beginPath();ctx.moveTo(a.x+ox,a.y+oy);ctx.lineTo(b.x+ox+.001,b.y+oy+.001);ctx.stroke();
  }
  const patterns=new Set(['hearts','heartline','kittens','puppies','bunnies','paws','butterflies','flowers','snowflakes','gifts','notes','sparkles']);
  const motifSize=w=>Math.min(125,14+w*1.1);
  const heart='M0 4C-2 1 -9 -2 -9 -6C-9 -11 -3 -12 0 -7C3 -12 9 -11 9 -6C9 -2 2 1 0 4Z';
  const faces={
    kittens:'M-8 -2L-9 -10L-3 -6Q0 -7 3 -6L9 -10L8 -2C12 5 7 9 0 9C-7 9 -12 5 -8 -2Z',
    puppies:'M-5 -6Q0 -9 5 -6C9 -10 12 -7 11 -2Q10 3 7 1C8 8 3 9 0 9C-3 9 -8 8 -7 1Q-10 3 -11 -2C-12 -7 -9 -10 -5 -6Z',
    bunnies:'M-6 -1C-10 -9 -8 -12 -5 -11Q-1 -10 -1 -3L1 -3Q1 -10 5 -11C8 -12 10 -9 6 -1C13 5 8 10 0 10C-8 10 -13 5 -6 -1Z'
  };
  function motifPath(ctx,data){
    ctx.beginPath();
    for(const part of data.match(/[MLQCZ][^MLQCZ]*/g)){
      const pts=part.slice(1).trim().split(/\s+/).filter(Boolean).map(Number);
      const cmd={M:'moveTo',L:'lineTo',Q:'quadraticCurveTo',C:'bezierCurveTo',Z:'closePath'}[part[0]];
      ctx[cmd](...pts);
    }
  }
  function drawPattern(ctx,t,x,y,w){
    const scale=motifSize(w)/23;
    ctx.translate(x,y);ctx.scale(scale,scale);
    ctx.lineWidth=1.55;ctx.lineJoin='round';ctx.lineCap='round';
    if(t==='hearts'||t==='heartline'){
      ctx.translate(0,3);motifPath(ctx,heart);
      if(t==='hearts')ctx.fill();else ctx.stroke();
    }else if(Object.hasOwn(faces,t)){
      motifPath(ctx,faces[t]);ctx.stroke();
      for(const xx of [-3.4,3.4])ellipse(ctx,xx,t==='bunnies'?2:0,1.05,1.25);
      ellipse(ctx,0,3.4,1.2,.75);
      motifPath(ctx,'M-3 5Q-1.5 6.6 0 4.5Q1.5 6.6 3 5');ctx.stroke();
      if(t==='kittens'){motifPath(ctx,'M-10 2L-5 3 M-10 5L-5 5 M10 2L5 3 M10 5L5 5');ctx.stroke();}
      if(t==='puppies'){motifPath(ctx,'M-5 -6Q-7 -3 -7 1 M5 -6Q7 -3 7 1');ctx.stroke();}
    }else if(t==='paws'){
      motifPath(ctx,'M-6 5C-6 2 -3 -1 0 -1C3 -1 6 2 6 5Q6 9 2 8Q0 7 -2 8Q-6 9 -6 5Z');ctx.fill();
      for(const [xx,yy,a] of [[-7,-2,-.35],[-3,-6,-.15],[3,-6,.15],[7,-2,.35]])ellipse(ctx,xx,yy,1.8,2.6,a);
    }else if(t==='butterflies'){
      motifPath(ctx,'M-1 -3C-10 -12 -13 -6 -9 0Q-8 2 -5 2C-13 6 -6 13 -1 5L0 2L1 5C6 13 13 6 5 2Q8 2 9 0C13 -6 10 -12 1 -3Z M-1 -3Q-2 -7 -4 -8 M1 -3Q2 -7 4 -8');ctx.stroke();
    }else if(t==='flowers'){
      for(let i=0;i<5;i++){const a=i*tau/5-Math.PI/2;ellipse(ctx,Math.cos(a)*5.9,Math.sin(a)*5.9,4.3,2.9,a);}
      ellipse(ctx,0,0,1.9,1.9);
    }else if(t==='snowflakes'){
      for(let i=0;i<6;i++){
        ctx.save();ctx.rotate(i*tau/6);motifPath(ctx,'M0 0L0 -10 M-2.6 -7.5L0 -5L2.6 -7.5');ctx.stroke();ctx.restore();
      }
    }else if(t==='gifts'){
      motifPath(ctx,'M-8 -1L-8 9L8 9L8 -1 M-9 -1L-9 -5L9 -5L9 -1Z M0 -5L0 9 M0 -5C-13 -3 -8 -15 0 -5C13 -3 8 -15 0 -5');ctx.stroke();
    }else if(t==='notes'){
      motifPath(ctx,'M-4 5L-4 -6L7 -9L7 3 M-4 -2L7 -5');ctx.stroke();
      ellipse(ctx,-6.2,5,3.1,2.25,-.28);ellipse(ctx,4.8,3,3.1,2.25,-.28);
    }else if(t==='sparkles'){
      motifPath(ctx,'M-2 -9Q-1 -3 5 -2Q-1 0 -2 6Q-4 0 -9 -2Q-4 -4 -2 -9Z M6 1Q7 4 10 5Q7 6 6 9Q5 6 2 5Q5 4 6 1Z');ctx.fill();
    }
  }
  function stamp(ctx,t,x,y,w,color,angle){
    const seed=(Math.round(x*16)*73856093)^(Math.round(y*16)*19349663);
    if(patterns.has(t)){drawPattern(ctx,t,x,y,w);return;}
    if(t==='calligraphy'){ellipse(ctx,x,y,w*.73,w*.13,-.65);return;}
    if(t==='dots'){ellipse(ctx,x,y,w*.49,w*.49);return;}
    if(t==='dash'){
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.fillRect(-w*.72,-w*.13,w*1.44,Math.max(.8,w*.26));ctx.restore();return;
    }
    if(t==='stars'){
      const size=Math.max(2.5,w*.76);ctx.beginPath();
      for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=size*(i%2?.42:1),px=x+r*Math.cos(a),py=y+r*Math.sin(a);if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py);}
      ctx.closePath();ctx.fill();return;
    }
    if(t==='watercolor'){
      ctx.globalAlpha*=.10;ellipse(ctx,x,y,w*.81,w*.63,angle);
      ellipse(ctx,x+Math.cos(angle)*w*.12,y+Math.sin(angle)*w*.12,w*.55,w*.43,angle);return;
    }
    if(t==='soft'){
      const r=Math.max(1,w*.75),g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,color);g.addColorStop(1,'transparent');
      ctx.fillStyle=g;ctx.globalAlpha*=.34;ellipse(ctx,x,y,r,r);return;
    }
    if(t==='marker'){
      ctx.globalAlpha*=.45;ellipse(ctx,x,y,w*.68,w*.30,-.82);return;
    }
    const count=t==='spray'?16:t==='chalk'?13:10;
    for(let i=0;i<count;i++){
      const a=unit(seed,i*3)*tau,q=unit(seed,i*3+1),r=Math.sqrt(q)*w*(t==='spray'?1.37:t==='chalk'?.72:.51);
      const xx=x+Math.cos(a)*r, yy=y+Math.sin(a)*r,z=unit(seed,i*3+2);
      const size=t==='crayon'?Math.max(.55,w*(.06+.12*z)):t==='chalk'?Math.max(.4,w*(.035+.09*z)):Math.max(.42,w*(.027+.056*z));
      ctx.globalAlpha=t==='crayon'?.28+z*.56:t==='chalk'?.13+z*.57:.24+z*.55;
      if(t==='crayon'){ctx.save();ctx.translate(xx,yy);ctx.rotate(-.62);ctx.fillRect(-size,-size*.27,2*size,size*.54);ctx.restore();}
      else ellipse(ctx,xx,yy,size,size);
    }
  }
  function stroke(ctx,a,b,{type='round',color='#000000',width=4,first=false}={}){
    if(!ctx||!a||!b||![a.x,a.y,b.x,b.y].every(Number.isFinite))return;
    const t=normalize(type), w=Math.max(1,Math.min(100,Number(width)||4));
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),angle=d?Math.atan2(dy,dx):0;
    ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;
    try {
      if(t==='round'||t==='flat'||t==='thin'){
        if(d>0)line(ctx,a,b,t==='thin'?w*.34:w,t==='flat'?'square':'round');
        else if(t==='flat')ctx.fillRect(a.x-w*.5,a.y-w*.5,w,w);
        else ellipse(ctx,a.x,a.y,w*(t==='thin'?.17:.5),w*(t==='thin'?.17:.5));
        return;
      }
      if(t==='ribbon'){
        const off=w*.39, previous=ribbonState.get(ctx);
        if(!d){
          ellipse(ctx,a.x,a.y,w*.13,w*.13);
          ribbonState.delete(ctx);
        } else {
          const ox=-dy/d*off,oy=dx/d*off;
          for(const sign of [-1,1]){
            const continuous=!first&&previous&&previous.x===a.x&&previous.y===a.y&&previous.w===w;
            const pox=continuous?previous.ox:ox, poy=continuous?previous.oy:oy;
            line(ctx,{x:a.x+sign*pox,y:a.y+sign*poy},{x:b.x+sign*ox,y:b.y+sign*oy},w*.24);
          }
          ribbonState.set(ctx,{x:b.x,y:b.y,w,ox,oy});
        }
        return;
      }
      const spacing=Math.max(1,patterns.has(t)?motifSize(w)*1.27:t==='dots'?w*1.41:t==='stars'?w*2.03:t==='dash'?w*2.1:t==='calligraphy'?w*.14:
        t==='marker'?w*.23:t==='watercolor'?w*.31:t==='soft'?w*.25:t==='spray'?w*.39:w*.24);
      const old=stampState.get(ctx), reset=first||!old||old.t!==t||old.w!==w||old.x!==a.x||old.y!==a.y;
      let next=reset?0:old.next;
      for(;next<=d;next+=spacing){
        const f=d?next/d:0;
        ctx.save();
        try{stamp(ctx,t,a.x+dx*f,a.y+dy*f,w,color,angle);}finally{ctx.restore();}
      }
      stampState.set(ctx,{t,w,x:b.x,y:b.y,next:next-d});
    } finally{ctx.restore();}
  }
  const css=`
  .pe-brush-trigger{display:inline-flex;align-items:center;justify-content:space-between;gap:5px;max-width:100%;min-width:90px;white-space:nowrap;cursor:pointer;padding:4px 7px!important}
  .pe-brush-trigger span:first-child{overflow:hidden;text-overflow:ellipsis}
  .pe-brush-panel{position:fixed;inset:auto;z-index:2147483000;margin:0;width:min(380px,calc(100vw - 12px));box-sizing:border-box;overflow:auto;overscroll-behavior:contain;border:1px solid #9aafc6;border-radius:12px;padding:10px 11px 11px;background:#fff;color:#142535;box-shadow:0 10px 32px #10233542;font:14px/1.22 system-ui,sans-serif;text-align:left}
  .pe-brush-panel[hidden]{display:none!important}.pe-brush-panel *{box-sizing:border-box}
  .pe-brush-head{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #dbe5ef;padding-bottom:5px;margin-bottom:6px}
  .pe-brush-head{position:sticky;top:-10px;background:white;z-index:1}.pe-brush-head h2{margin-right:auto!important}.pe-brush-head h2{font:700 16px/1.2 system-ui;margin:0}.pe-brush-head button{flex:none;min-width:35px;min-height:35px}
  .pe-brush-group{margin:7px 0 3px}.pe-brush-group h3{font:700 13px/1.15 system-ui;margin:0 0 4px;padding:3px 5px;border-radius:4px;color:#243e54;background:#edf3fa}
  .pe-brush-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(72px,1fr));gap:5px}
  .pe-brush-option{display:flex!important;flex-direction:column;justify-content:center;align-items:center;gap:2px;min-width:0;min-height:49px;padding:2px!important;width:100%;text-align:center;border:1px solid #cbd7e2!important;border-radius:6px;background:#fff!important;color:#142535!important;cursor:pointer;font:12px/1.12 system-ui!important}
  .pe-brush-option:hover{background:#eef6ff!important}.pe-brush-option[aria-pressed="true"]{background:#e0f0ff!important;border:1px solid #126ac2!important}
  .pe-brush-panel button:focus-visible,.pe-brush-trigger:focus-visible{outline:3px solid #145ea4;outline-offset:1px}
  .pe-brush-option canvas{display:block;width:64px;height:22px;max-width:100%;pointer-events:none}
  @media (pointer:coarse){.pe-brush-option{min-height:54px}.pe-brush-head button{min-width:44px;min-height:44px}}
  `;
  let serial=0,closeOpen=null;
  function el(tag, cls, text) {
    const item=document.createElement(tag); if(cls)item.className=cls;if(text)item.textContent=text;return item;
  }
  function preview(canvas,t){
    const ctx=canvas.getContext('2d'),w=5.6, color='#245384';
    if(patterns.has(t)){
      ctx.save();
      ctx.fillStyle=ctx.strokeStyle=color;
      for(const x of [13,32,51]){ctx.save();drawPattern(ctx,t,x,15,3);ctx.restore()}
      ctx.restore();return;
    }
    const path=Array.from({length:45},(_,i)=>({x:6+i*1.16,y:17+5*Math.sin(i/7)}));
    stroke(ctx,path[0],path[0],{type:t,width:w,color,first:true});
    for(let i=1;i<path.length;i++)stroke(ctx,path[i-1],path[i],{type:t,width:w,color});
  }
  function render(container,onSelect){
    if(!container)return;
    if(!document.getElementById('pe-brush-ux-css')){
      const style=el('style');style.id='pe-brush-ux-css';style.textContent=css;document.head.append(style);
    }
    const title=el('h2','', 'Пензлі'), button=el('button','pe-brush-trigger'), selected=el('span','',label('round')), caret=el('span','', '▾');
    const panel=el('section','pe-brush-panel'), head=el('div','pe-brush-head'), close=el('button','', '×');
    const id='pe-brush-menu-'+(++serial);title.id=id+'-title';panel.id=id;
    panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby',title.id);panel.hidden=true;
    button.type=close.type='button';caret.setAttribute('aria-hidden','true');close.setAttribute('aria-label','Закрити галерею пензлів');
    button.setAttribute('aria-controls',id);button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-expanded','false');
    button.title='Обрати пензель';button.append(selected,caret);container.append(button);head.append(title,close);panel.append(head);document.body.append(panel);
    const choices=[];
    const goPatterns=el('button','', 'Візерунки');goPatterns.type='button';head.insertBefore(goPatterns,close);
    goPatterns.addEventListener('click',()=>{
      const first=choices.find(x=>x.dataset.brush==='dots');
      if(first){first.focus({preventScroll:true});const section=first.closest('.pe-brush-group');panel.scrollTop=section.offsetTop-head.offsetHeight-20;}
    });
    let current='round';
    function setType(type){
      current=normalize(type);selected.textContent=label(current);button.setAttribute('aria-label','Пензлі: '+label(current));
      for(const item of choices)item.setAttribute('aria-pressed', String(item.dataset.brush===current));
    }
    function reposition(){
      if(panel.hidden)return;
      const r=button.getBoundingClientRect(), vw=window.innerWidth,vh=window.innerHeight;
      const beneath=vh-r.bottom-6, above=r.top-6;
      panel.style.maxHeight=Math.max(70,Math.min(vh-12, Math.max(beneath,above)))+'px';
      const width=panel.offsetWidth, height=panel.offsetHeight;
      panel.style.left=Math.max(6,Math.min(r.left,vw-width-6))+'px';
      panel.style.top=Math.max(6,Math.min(beneath>=height||beneath>=above?r.bottom+3:r.top-height-3,vh-height-6))+'px';
    }
    function hide(refocus=false){
      if(panel.hidden)return;
      if(typeof panel.hidePopover==='function'&&panel.matches(':popover-open'))panel.hidePopover();
      panel.hidden=true;button.setAttribute('aria-expanded','false');
      if(closeOpen===hide)closeOpen=null;
      if(refocus)button.focus({preventScroll:true});
    }
    function open(){
      if(closeOpen && closeOpen!==hide)closeOpen();
      panel.hidden=false;
      if(typeof panel.showPopover==='function'){panel.setAttribute('popover','manual');panel.showPopover();}
      button.setAttribute('aria-expanded','true');closeOpen=hide;reposition();panel.scrollTop=0;
      const item=choices.find(x=>x.dataset.brush===current);if(item){item.focus({preventScroll:true});if(item.offsetTop+item.offsetHeight>panel.clientHeight)panel.scrollTop=item.offsetTop-head.offsetHeight-20;}
    }
    for(const [group, items] of groups){
      const section=el('div','pe-brush-group'), heading=el('h3','',group), grid=el('div','pe-brush-grid');
      for(const [type,name] of items){
        const item=el('button','pe-brush-option'), canvas=el('canvas');
        item.type='button';item.dataset.brush=type;item.title=name;canvas.width=64;canvas.height=30;canvas.setAttribute('aria-hidden','true');
        item.append(canvas,el('span','',name));preview(canvas,type);choices.push(item);grid.append(item);
        item.addEventListener('click',()=>{setType(type);hide(true);onSelect?.(type);});
      }
      section.append(heading,grid);panel.append(section);
    }
    setType('round');button.addEventListener('click',()=>panel.hidden?open():hide(true));close.addEventListener('click',()=>hide(true));
    document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))hide();});
    document.addEventListener('focusin',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))hide();});
    document.addEventListener('keydown',e=>{
      if(panel.hidden)return;
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();hide(true);return;}
      const ix=choices.indexOf(document.activeElement);
      if(ix<0)return;
      const side=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
      if(side || e.key==='Home' || e.key==='End'){
        e.preventDefault();choices[e.key==='Home'?0:e.key==='End'?choices.length-1:(ix+side+choices.length)%choices.length].focus();
      }
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){
        const sign=e.key==='ArrowDown'?1:-1, b=choices[ix].getBoundingClientRect(), bx=b.left+b.width/2;
        const rows=choices.map(i=>{const r=i.getBoundingClientRect();return {i,y:(r.top-b.top)*sign,x:r.left+r.width/2};}).filter(i=>i.y>2);
        if(rows.length){const y=Math.min(...rows.map(i=>i.y));rows.filter(i=>Math.abs(i.y-y)<2).sort((a,b)=>Math.abs(a.x-bx)-Math.abs(b.x-bx))[0].i.focus();e.preventDefault();}
      }
    },true);
    window.addEventListener('resize',reposition);
    document.addEventListener('scroll',e=>{if(!panel.contains(e.target))reposition();},true);
    return {setType,close:hide,button,panel};
  }
  window.PaintBrushes={render,stroke,label,count:Object.keys(names).length};
})();
