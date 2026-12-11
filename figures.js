(() => {
  'use strict';
  const groups = [
    ['Лінії та з’єднувачі', [
      ['line','Пряма'],['linearrow','Лінія зі стрілкою'],['linedouble','Лінія з двома стрілками'],['elbow','Кутовий з’єднувач'],['elbowarrow','Кутовий з’єднувач зі стрілкою'],['elbowdouble','Подвійний кутовий з’єднувач'],['curve','Сполучна крива'],['curvearrow','Крива зі стрілкою'],['wave','Хвиля'],['arch','Дуга'],['zigzag','Зигзаг']
    ]],
    ['Прямокутники', [
      ['rect','Прямокутник'],['roundrect','Заокруглений прямокутник'],['roundtop','Заокруглені кути зверху'],['rounddiag','Заокруглені протилежні кути'],['chamferone','Прямокутник зі зрізаним кутом'],['chamfertop','Зрізані верхні кути'],['chamferdiag','Зрізані протилежні кути'],['frame','Рамка']
    ]],
    ['Основні фігури', [
      ['ellipse','Овал'],['triangle','Трикутник'],['righttriangle','Прямокутний трикутник'],['diamond','Ромб'],['parallelogram','Паралелограм'],['trapezoid','Трапеція'],['pentagon','П’ятикутник'],['hexagon','Шестикутник'],['heptagon','Семикутник'],['octagon','Восьмикутник'],['decagon','Десятикутник'],['dodecagon','Дванадцятикутник'],['pie','Сектор кола'],['semicircle','Півколо'],['ring','Кільце'],['heart','Серце'],['moon','Місяць'],['sun','Сонце'],['cloud','Хмаринка'],['smile','Усмішка'],['bolt','Блискавка'],['drop','Крапля'],['cube','Куб'],['cylinder','Циліндр']
    ]],
    ['Фігурні стрілки', [
      ['arrow','Стрілка праворуч'],['arrowleft','Стрілка ліворуч'],['arrowup','Стрілка вгору'],['arrowdown','Стрілка вниз'],['arrowlr','Стрілка ліворуч і праворуч'],['arrowud','Стрілка вгору й униз'],['arrowfour','Стрілка в чотири боки'],['arrowbend','Стрілка з поворотом'],['arrowturn','Поворотна стрілка'],['chevron','Шеврон'],['arrownotch','Стрілка з виїмкою']
    ]],
    ['Фігури для формул', [
      ['mathplus','Плюс'],['mathminus','Мінус'],['mathmultiply','Множення'],['mathdivide','Ділення'],['mathequal','Дорівнює'],['mathne','Не дорівнює'],['mathless','Менше'],['mathgreater','Більше']
    ]],
    ['Блок-схема', [
      ['flowprocess','Процес'],['flowpredefined','Підпрограма'],['flowterminal','Початок або кінець'],['flowdecision','Умова'],['flowdata','Введення або виведення'],['flowdocument','Документ'],['flowmultidoc','Кілька документів'],['flowmanual','Ручне введення'],['flowsetup','Підготовка'],['flowdelay','Затримка'],['flowstore','Збереження даних'],['flowconnect','З’єднання на сторінці'],['flowoffpage','Перехід на іншу сторінку']
    ]],
    ['Зірки та стрічки', [
      ['star4','Зірка з 4 променями'],['star','Зірка з 5 променями'],['star6','Зірка з 6 променями'],['star8','Зірка з 8 променями'],['star10','Зірка з 10 променями'],['star12','Зірка з 12 променями'],['star16','Зірка з 16 променями'],['seal','Зубчаста печатка'],['ribbon','Стрічка'],['ribbonwave','Хвиляста стрічка'],['banner','Сувій']
    ]]
  ];
  const shapes = new Map(groups.flatMap(([, entries]) => entries));
  const openShapes = new Set(groups[0][1].map(([id]) => id));
  const has = id => shapes.has(id);
  const label = id => shapes.get(id) || 'Фігура';
  const isOpen = id => openShapes.has(id);
  const rad = Math.PI * 2;
  const shapeArrow = [[0,.33],[.61,.33],[.61,0],[1,.5],[.61,1],[.61,.67],[0,.67]];
  const arrowDouble = [[0,.5],[.28,0],[.28,.31],[.72,.31],[.72,0],[1,.5],[.72,1],[.72,.69],[.28,.69],[.28,1]];
  const cross = [[.38,0],[.62,0],[.62,.38],[1,.38],[1,.62],[.62,.62],[.62,1],[.38,1],[.38,.62],[0,.62],[0,.38],[.38,.38]];
  const process = [[0,.08],[1,.08],[1,.92],[0,.92]];
  const data = [[.25,.06],[1,.06],[.75,.94],[0,.94]];
  const diamond = [[.5,0],[1,.5],[.5,1],[0,.5]];
  const head = (ctx, from, to) => {
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    const length = Math.min(19, Math.max(3, Math.hypot(to.x-from.x,to.y-from.y)*.26));
    ctx.moveTo(to.x-length*Math.cos(angle-.55),to.y-length*Math.sin(angle-.55));
    ctx.lineTo(to.x,to.y);
    ctx.lineTo(to.x-length*Math.cos(angle+.55),to.y-length*Math.sin(angle+.55));
  };
  function path(ctx,type,x,y,w,h,direction) {
    if (!has(type)) return false;
    const m = (u,v) => ctx.moveTo(x+u*w,y+v*h);
    const l = (u,v) => ctx.lineTo(x+u*w,y+v*h);
    const b = (a,c,d,e,f,g) => ctx.bezierCurveTo(x+a*w,y+c*h,x+d*w,y+e*h,x+f*w,y+g*h);
    const q = (a,c,d,e) => ctx.quadraticCurveTo(x+a*w,y+c*h,x+d*w,y+e*h);
    const ell = (a,c,rx,ry,start=0,end=rad,reverse=false) => ctx.ellipse(x+a*w,y+c*h,Math.abs(rx*w),Math.abs(ry*h),0,start,end,reverse);
    const rect = (a,c,ww,hh) => ctx.rect(x+a*w,y+c*h,w*ww,h*hh);
    const close = () => ctx.closePath();
    const points = (xy,closed=false) => { xy.forEach(([u,v],i) => (i?l:m)(u,v)); if(closed) close(); };
    const poly = xy => points(xy,true);
    const regular = (n,inside=null,outer=.5,theta=-Math.PI/2) => poly(Array.from({length:n*(inside===null?1:2)},(_,i)=>{
      const t=theta+i*rad/(n*(inside===null?1:2)),r=inside!==null&&i%2?inside:outer;
      return [.5+Math.cos(t)*r,.5+Math.sin(t)*r];
    }));
    const rounded = (a,c,d,e,[tl,tr,br,bl]) => {
      m(a+tl,c); l(d-tr,c); if(tr)q(d,c,d,c+tr); l(d,e-br); if(br)q(d,e,d-br,e);
      l(a+bl,e); if(bl)q(a,e,a,e-bl); l(a,c+tl); if(tl)q(a,c,a+tl,c); close();
    };
    const transform = (xy,f) => poly(xy.map(p=>f(...p)));
    const document = (a,c,ww,hh) => {
      m(a,c); l(a+ww,c); l(a+ww,c+hh*.78);
      b(a+ww*.68,c+hh*.49,a+ww*.28,c+hh*1.23,a,c+hh*.93); close();
    };
    const borderLine = (a,c,d,e) => {m(a,c);l(d,e);};
    const p = direction?.a || {x,y};
    const end = direction?.b || {x:x+w,y:y+h};
    const px=p.x,py=p.y,ex=end.x,ey=end.y;
    const isRight=ex>=px?1:-1;
    switch(type) {
      case 'line': case 'linearrow': case 'linedouble':
        ctx.moveTo(px,py);ctx.lineTo(ex,ey);
        if(type!=='line')head(ctx,p,end);if(type==='linedouble')head(ctx,end,p);break;
      case 'elbow': case 'elbowarrow': case 'elbowdouble': {
        const mid=(px+ex)/2;
        ctx.moveTo(px,py);ctx.lineTo(mid,py);ctx.lineTo(mid,ey);ctx.lineTo(ex,ey);
        if(type!=='elbow')head(ctx,{x:ex-isRight*Math.max(6,Math.abs(ex-mid)),y:ey},end);
        if(type==='elbowdouble')head(ctx,{x:px+isRight*Math.max(6,Math.abs(px-mid)),y:py},p);
        break;
      }
      case 'curve': case 'curvearrow':
        ctx.moveTo(px,py);ctx.quadraticCurveTo(px,ey,ex,ey);
        if(type==='curvearrow')head(ctx,{x:ex-isRight*Math.max(6,Math.abs(ex-px)*.5),y:ey},end);
        break;
      case 'wave':
        ctx.moveTo(px,py);ctx.bezierCurveTo(px+(ex-px)*.33,py+(ey-py)*1.4,px+(ex-px)*.67,py-(ey-py)*.4,ex,ey);break;
      case 'arch':m(0,1); b(.09,-.22,.91,-.22,1,1); break;
      case 'zigzag':points([[0,.8],[.24,.12],[.5,.8],[.76,.12],[1,.8]]);break;
      case 'rect':rect(0,0,1,1);break;
      case 'roundrect':rounded(0,0,1,1,[.19,.19,.19,.19]);break;
      case 'roundtop':rounded(0,0,1,1,[.23,.23,0,0]);break;
      case 'rounddiag':rounded(0,0,1,1,[.24,0,.24,0]);break;
      case 'chamferone':poly([[0,0],[.72,0],[1,.28],[1,1],[0,1]]);break;
      case 'chamfertop':poly([[0,.25],[.25,0],[.75,0],[1,.25],[1,1],[0,1]]);break;
      case 'chamferdiag':poly([[0,.23],[.23,0],[1,0],[1,.77],[.77,1],[0,1]]);break;
      case 'frame':rect(0,0,1,1);poly([[.19,.19],[.19,.81],[.81,.81],[.81,.19]]);break;
      case 'ellipse':ell(.5,.5,.5,.5);close();break;
      case 'triangle':poly([[.5,0],[1,1],[0,1]]);break;
      case 'righttriangle':poly([[0,0],[1,1],[0,1]]);break;
      case 'diamond':poly(diamond);break;
      case 'trapezoid':poly([[.23,0],[.77,0],[1,1],[0,1]]);break;
      case 'parallelogram':poly([[.26,0],[1,0],[.74,1],[0,1]]);break;
      case 'pentagon': regular(5);break; case 'hexagon':regular(6);break;case 'heptagon':regular(7);break;
      case 'octagon':regular(8,null,.5,-Math.PI*5/8);break;case 'decagon':regular(10);break;case 'dodecagon':regular(12);break;
      case 'pie':m(.5,.5);l(.5,0);ell(.5,.5,.49,.49,-Math.PI/2,0,true);close();break;
      case 'semicircle':ell(.5,1,.5,.95,Math.PI,rad);close();break;
      case 'ring':ell(.5,.5,.49,.49);close();m(.77,.5);ell(.5,.5,.27,.27,0,-rad,true);close();break;
      case 'heart':m(.5,.99);b(-.13,.58,-.11,.02,.18,.03); b(.37,-.015,.46,.13,.5,.26);b(.54,.13,.63,-.015,.82,.03);b(1.11,.02,1.13,.58,.5,.99);close();break;
      case 'moon':m(.72,.04);b(.09,-.13,-.18,.56,.22,.89);b(.42,1.05,.79,1.02,.98,.74);b(.57,.86,.28,.4,.72,.04);close();break;
      case 'sun':regular(12,.35);break;
      case 'cloud':m(.18,.84);b(-.06,.84,-.02,.49,.18,.45);b(.13,.22,.4,.11,.53,.32);b(.73,.13,.91,.3,.89,.48);b(1.08,.48,1.06,.85,.81,.84);close();break;
      case 'smile':
        ell(.5,.5,.48,.48);close();
        m(.391,.36);ell(.35,.36,.041,.052,0,-rad,true);close();
        m(.691,.36);ell(.65,.36,.041,.052,0,-rad,true);close();
        m(.25,.58);q(.5,.88,.75,.58);q(.5,.76,.25,.58);close();break;
      case 'bolt':poly([[.48,0],[.87,0],[.62,.43],[.94,.43],[.25,1],[.42,.57],[.13,.57]]);break;
      case 'drop':m(.5,.02);b(.37,.29,.06,.46,.13,.7);b(.2,1.09,.8,1.09,.87,.7);b(.94,.46,.63,.29,.5,.02);close();break;
      case 'cube':poly([[0,.25],[.3,.02],[1,.02],[1,.75],[.7,.98],[0,.98]]);points([[0,.25],[.7,.25],[1,.02],[.7,.25],[0,.25]]);borderLine(.7,.25,.7,.98);break;
      case 'cylinder':m(0,.21);b(0,-.04,1,-.04,1,.21);l(1,.79);b(1,1.04,0,1.04,0,.79);close();m(0,.21);b(0,.46,1,.46,1,.21);b(1,.46,0,.46,0,.21);break;
      case 'arrow':poly(shapeArrow);break;
      case 'arrowleft':transform(shapeArrow,(u,v)=>[1-u,v]);break;
      case 'arrowup':transform(shapeArrow,(u,v)=>[v,1-u]);break;
      case 'arrowdown':transform(shapeArrow,(u,v)=>[1-v,u]);break;
      case 'arrowlr':poly(arrowDouble);break;
      case 'arrowud':transform(arrowDouble,(u,v)=>[v,1-u]);break;
      case 'arrowfour':poly([[.5,0],[.71,.22],[.6,.22],[.6,.4],[.78,.4],[.78,.29],[1,.5],[.78,.71],[.78,.6],[.6,.6],[.6,.78],[.71,.78],[.5,1],[.29,.78],[.4,.78],[.4,.6],[.22,.6],[.22,.71],[0,.5],[.22,.29],[.22,.4],[.4,.4],[.4,.22],[.29,.22]]);break;
      case 'arrowbend':poly([[.06,.98],[.06,.24],[.59,.24],[.59,0],[.99,.37],[.59,.74],[.59,.51],[.32,.51],[.32,.98]]);break;
      case 'arrowturn':m(.11,.98);l(.11,.45);b(.11,-.1,.89,-.1,.89,.45);l(.89,.57);l(1,.57);l(.77,.91);l(.54,.57);l(.66,.57);l(.66,.43);b(.66,.17,.34,.17,.34,.43);l(.34,.98);close();break;
      case 'chevron':poly([[0,0],[.58,0],[1,.5],[.58,1],[0,1],[.42,.5]]);break;
      case 'arrownotch':poly([[0,.22],[.58,.22],[.58,0],[1,.5],[.58,1],[.58,.78],[0,.78],[.21,.5]]);break;
      case 'mathplus':poly(cross);break;
      case 'mathminus':rect(.025,.37,.95,.26);break;
      case 'mathmultiply':transform(cross,(u,v)=>[.5+((u-.5)-(v-.5))*.69,.5+((u-.5)+(v-.5))*.69]);break;
      case 'mathdivide':rect(.04,.42,.92,.16);m(.62,.19);ell(.5,.19,.12,.12);close();m(.62,.81);ell(.5,.81,.12,.12);close();break;
      case 'mathequal':rect(.025,.18,.95,.22);rect(.025,.60,.95,.22);break;
      case 'mathne':poly([[.025,.18],[.64,.18],[.78,0],[.97,0],[.83,.18],[.98,.18],[.98,.37],[.68,.37],[.48,.63],[.98,.63],[.98,.82],[.34,.82],[.20,1],[.01,1],[.15,.82],[.025,.82],[.025,.63],[.29,.63],[.49,.37],[.025,.37]]);break;
      case 'mathless':case 'mathgreater':transform([[.98,.02],[.98,.22],[.23,.5],[.98,.78],[.98,.98],[.02,.61],[.02,.39]],(u,v)=>[type==='mathgreater'?1-u:u,v]);break;
      case 'flowprocess':poly(process);break;
      case 'flowpredefined':poly(process);borderLine(.19,.08,.19,.92);borderLine(.81,.08,.81,.92);break;
      case 'flowterminal':rounded(0,.14,1,.86,[.34,.34,.34,.34]);break;
      case 'flowdecision':poly(diamond);break;
      case 'flowdata':poly(data);break;
      case 'flowdocument':document(0,.06,1,.9);break;
      case 'flowmultidoc':m(.01,.27);l(.11,.27);l(.11,.16);l(.21,.16);l(.21,.05);l(.99,.05);l(.99,.67);l(.89,.67);l(.89,.76);l(.79,.76);l(.79,.84);b(.56,.69,.18,1.06,.01,.93);close();points([[.21,.16],[.89,.16],[.89,.67],[.89,.16],[.21,.16]]);points([[.11,.27],[.79,.27],[.79,.76],[.79,.27],[.11,.27]]);break;
      case 'flowmanual':poly([[0,.27],[1,.04],[1,.94],[0,.94]]);break;
      case 'flowsetup':poly([[0,.5],[.18,.06],[.82,.06],[1,.5],[.82,.94],[.18,.94]]);break;
      case 'flowdelay':m(0,.08);l(.52,.08);b(1.15,.08,1.15,.92,.52,.92);l(0,.92);close();break;
      case 'flowstore':m(.17,.09);l(.85,.09);b(1.06,.25,1.06,.75,.85,.91);l(.17,.91);b(-.06,.78,-.06,.22,.17,.09);close();m(.87,.11);b(.63,.29,.63,.71,.87,.89);b(.63,.71,.63,.29,.87,.11);break;
      case 'flowconnect':ell(.5,.5,.36,.44);close();break;
      case 'flowoffpage':poly([[0,.05],[1,.05],[1,.63],[.5,.98],[0,.63]]);break;
      case 'star4':regular(4,.18);break;case 'star':regular(5,.22);break;case 'star6':regular(6,.26);break;
      case 'star8':regular(8,.28);break;case 'star10':regular(10,.33);break;case 'star12':regular(12,.36);break;
      case 'star16':regular(16,.39);break;case 'seal':regular(24,.44);break;
      case 'ribbon':
        poly([[0,.23],[.18,.23],[.18,.08],[.82,.08],[.82,.23],[1,.23],[.9,.5],[1,.77],[.82,.77],[.82,.92],[.18,.92],[.18,.77],[0,.77],[.1,.5]]);
        borderLine(.18,.24,.18,.76);borderLine(.82,.24,.82,.76);break;
      case 'ribbonwave':
        m(.02,.21);b(.35,-.04,.64,.46,.98,.21);l(.98,.81);b(.64,1.06,.35,.56,.02,.81);close();break;
      case 'banner':
        m(.12,.14);q(-.05,.06,.04,.37);l(.17,.37);l(.17,.84);q(.17,.97,.29,.94);l(.91,.94);q(1.06,.91,.97,.65);l(.84,.65);l(.84,.21);q(.84,.08,.72,.08);l(.12,.08);close();m(.17,.38);q(.24,.14,.12,.14);q(.24,.14,.17,.38);m(.84,.65);q(.77,.93,.91,.94);q(.77,.93,.84,.65);break;
    }
    return true;
  }

  const css = `
    .pf-trigger{display:inline-flex;align-items:center;gap:4px;max-width:100%;white-space:nowrap}
    .pf-trigger canvas,.pf-choice canvas{background:transparent;box-shadow:none;margin:0;touch-action:auto}
    .pf-trigger canvas{width:20px;height:16px}
    #pf-dialog{width:min(708px,calc(100vw - 16px));max-width:none;max-height:min(78vh,660px);padding:0;margin:auto;color:#1b2937;background:#f7f9fc;border:1px solid #b7c9dc;overflow:auto;overscroll-behavior:contain}
    #pf-dialog::backdrop{background:#16263460}
    .pf-top{position:sticky;top:0;z-index:1;padding:10px 12px;background:#f7f9fc;border-bottom:1px solid #cbd7e3}
    .pf-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}
    .pf-heading h2{margin:0;font-size:18px}
    #pf-dialog button.pf-close{padding:5px 9px;min-height:36px;min-width:40px;font-size:18px;border:1px solid #c5d0dd}
    .pf-fields{display:flex;gap:6px;flex-wrap:wrap}
    .pf-fields input,.pf-fields select{min-height:36px;min-width:0;color:inherit;background:#fff}
    .pf-fields input{flex:1 1 160px}
    .pf-fields select{flex:0 1 208px;max-width:100%;padding:5px}
    #pf-dialog [hidden]{display:none!important}
    .pf-content{padding:8px 12px 12px}
    .pf-section h3{margin:6px 0;font-size:13px;padding:5px 8px;background:#e7eef6;border-radius:5px}
    .pf-section+.pf-section{margin-top:8px}
    .pf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:4px}
    #pf-dialog button.pf-choice{display:grid;align-content:start;justify-items:center;gap:2px;background:#fff;border:1px solid #d4dee8;border-radius:5px;min-height:63px;padding:3px 2px;font-size:11px;line-height:1.12;color:#1b2937;text-align:center;white-space:normal;overflow-wrap:anywhere}
    #pf-dialog button.pf-choice:hover,#pf-dialog button.pf-choice[aria-pressed="true"]{background:#e0efff;border-color:#4285c8}
    #pf-dialog button:focus-visible,#pf-dialog input:focus-visible,#pf-dialog select:focus-visible,.pf-trigger:focus-visible{outline:2px solid #1764ac;outline-offset:-2px}
    .pf-choice canvas{width:35px;height:25px}
    .pf-sub{font-size:11px;color:#47596b;margin:5px 0 0}
    .pf-empty{padding:10px 0;margin:0}
    @media(max-width:450px){
      #pf-dialog{max-height:87vh;max-height:87dvh}
      .pf-content,.pf-top{padding-left:7px;padding-right:7px}
      .pf-fields select{flex:1 1 135px}
      .pf-grid{grid-template-columns:repeat(auto-fill,minmax(65px,1fr))}
      #pf-dialog button.pf-choice{min-height:66px}
    }
    @media(max-width:400px){.pf-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
  `;
  const el=(tag,cls,txt)=>{
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(txt!==undefined)node.textContent=txt;
    return node;
  };
  function drawIcon(canvas,id) {
    const ctx=canvas.getContext('2d');
    canvas.width=70;canvas.height=50;
    ctx.strokeStyle='#263d53';ctx.lineWidth=2.6;ctx.lineJoin='round';ctx.lineCap='round';
    ctx.clearRect(0,0,70,50);ctx.beginPath();
    path(ctx,id,14,7,42,35);
    ctx.stroke();
  }
  function render(container,onSelect) {
    if(!container || typeof onSelect!=='function') throw new TypeError('PaintFigures needs a container and selection callback');
    if(!document.querySelector('#pf-style')) {
      const style=el('style');style.id='pf-style';style.textContent=css;document.head.append(style);
    }
    const trigger=el('button','pf-trigger'); trigger.type='button';
    const triggerIcon=el('canvas');
    triggerIcon.setAttribute('aria-hidden','true');drawIcon(triggerIcon,'rect');
    const triggerText=el('span',null,'Усі фігури ▾');trigger.append(triggerIcon,triggerText);
    trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls','pf-dialog');
    trigger.setAttribute('aria-expanded','false');container.append(trigger);
    const dialog=el('dialog');dialog.id='pf-dialog';dialog.setAttribute('aria-labelledby','pf-title');
    const top=el('div','pf-top'),heading=el('div','pf-heading'),title=el('h2',null,'Усі фігури');
    title.id='pf-title';
    const close=el('button','pf-close','×');close.type='button';close.setAttribute('aria-label','Закрити фігури');
    heading.append(title,close);
    const fields=el('div','pf-fields');
    const search=el('input'); search.type='search';search.placeholder='Знайти фігуру';search.setAttribute('aria-label','Знайти фігуру');
    const category=el('select');category.setAttribute('aria-label','Категорія фігур');category.add(new Option('Усі категорії',''));
    groups.forEach(([group],i)=>category.add(new Option(group,String(i))));
    fields.append(search,category);
    const sub=el('p','pf-sub'); sub.setAttribute('aria-live','polite');
    top.append(heading,fields,sub);
    const content=el('div','pf-content'), empty=el('p','pf-empty','Нічого не знайдено. Спробуйте інше слово.');empty.hidden=true;
    dialog.append(top,content);
    document.body.append(dialog);
    const buttons=new Map(), sections=[];
    const normal=s=>s.toLocaleLowerCase('uk-UA').replace(/[’ʼ'\u0060]/g,'').trim();
    let selected=null;
    function select(id) {
      if(!id) {
        if(selected)buttons.get(selected)?.setAttribute('aria-pressed','false');
        selected=null;
        trigger.removeAttribute('title');
        trigger.setAttribute('aria-label','Усі фігури');
        drawIcon(triggerIcon,'rect');
        return;
      }
      if(!has(id))return;
      if(selected)buttons.get(selected)?.setAttribute('aria-pressed','false');
      selected=id;
      buttons.get(id)?.setAttribute('aria-pressed','true');
      trigger.title='Вибрано: '+label(id);
      trigger.setAttribute('aria-label','Усі фігури. Вибрано: '+label(id));
      drawIcon(triggerIcon,id);
    }
    for (const [group,entries] of groups) {
      const section=el('section','pf-section'), caption=el('h3',null,group), grid=el('div','pf-grid');
      for (const [id,name] of entries) {
        const btn=el('button','pf-choice'); btn.type='button';btn.dataset.figure=id;btn.title=name;
        btn.setAttribute('aria-pressed','false');
        const icon=el('canvas');icon.setAttribute('aria-hidden','true');drawIcon(icon,id);
        btn.append(icon,el('span',null,name));
        btn.addEventListener('click',()=>{select(id);dialog.close();onSelect(id);});
        buttons.set(id,btn);grid.append(btn);
      }
      sections.push({group,section,grid,entries});
      section.append(caption,grid);content.append(section);
    }
    content.append(empty);
    function filter() {
      const words=normal(search.value).split(/\s+/).filter(Boolean);
      let n=0;
      sections.forEach(({group,section,entries},i)=>{
        let visible=0;
        entries.forEach(([id,name])=>{
          const match=(category.value===''||Number(category.value)===i)&&words.every(word=>normal(name+' '+group).includes(word));
          buttons.get(id).hidden=!match;
          if(match)visible++;
        });
        section.hidden=!visible;
        n+=visible;
      });
      empty.hidden=n>0;
      sub.textContent=`Фігур: ${n}${selected?' · Вибрано: '+label(selected):''}`;
      dialog.scrollTop=0;
    }
    search.addEventListener('input',filter);
    category.addEventListener('change',filter);
    function show() {
      search.value='';category.value='';filter();dialog.showModal();trigger.setAttribute('aria-expanded','true');close.focus();
    }
    trigger.addEventListener('click',show);
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');if(trigger.getClientRects().length)trigger.focus();});
    dialog.addEventListener('click',event=>{
      if(event.target===dialog) {
        const r=dialog.getBoundingClientRect();
        if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
      }
    });
    dialog.addEventListener('keydown',event=>{
      const current=event.target.closest?.('button[data-figure]');
      if(!current||!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
      const visible=[...buttons.values()].filter(b=>!b.hidden);
      const idx=visible.indexOf(current);
      const columns=getComputedStyle(current.parentElement).gridTemplateColumns.split(' ').length;
      const offset={ArrowRight:1,ArrowLeft:-1,ArrowDown:columns,ArrowUp:-columns};
      const target=event.key==='Home'?0:event.key==='End'?visible.length-1:Math.min(visible.length-1,Math.max(0,idx+offset[event.key]));
      visible[target].focus();event.preventDefault();
    });
    return {select,close:()=>{if(dialog.open)dialog.close();}};
  }
  window.PaintFigures = Object.freeze({render,path,label,isOpen,has,count:shapes.size});
})();
