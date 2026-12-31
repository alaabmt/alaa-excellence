// Native reading blocks. Content is plain data and never becomes executable HTML.
function el(tag, cls = '', text = '') {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = String(text);
    return n;
}
function copy(tag, text, cls = '') {
    const n = el(tag, cls);
    if(typeof text!=='string')return n;
    // Keep a whole English term (or number) together inside the Arabic sentence.
    for (const part of text.split(/([a-zA-Z0-9]+(?:[ .&'’/-]+[a-zA-Z0-9]+)*%?)/g)) {
        if (!part) continue;
        if (/^[a-z0-9]/i.test(part)) {
            const term = el('bdi', '', part);
            term.dir = 'ltr';
            if (/[a-z]/i.test(part)) term.lang = 'en';
            n.append(term);
        } else n.append(part);
    }
    return n;
}
function button(label, cls = '') {
    const n = copy('button', label, cls);
    n.type = 'button';
    return n;
}
function feedback() {
    const n = el('div', 'ar-answer');
    n.setAttribute('role','status');
    n.setAttribute('aria-atomic','true');
    return n;
}
function english(text, cls='ar-en') {
    const p = el('p',cls,text);
    p.dir='ltr'; p.lang='en';
    return p;
}
function glossary(block) {
    const list = el('div','ar-glossary');
    for (const item of block.items) {
        const row = el('details');
        const toggle = el('summary');
        const term = el('bdi', '', item.term);
        term.dir = 'ltr'; term.lang = 'en';
        toggle.append(copy('strong',item.ar), term);
        row.append(toggle,copy('p',item.text));
        if(item.english)row.append(english(item.english));
        list.append(row);
    }
    return list;
}
function choice(block) {
    const group = el('fieldset','ar-choice');
    const answer = feedback();
    group.append(copy('legend', block.ask));
    const options = block.items.map((item,index) => {
        const b = button(item.label,'ar-response');
        b.setAttribute('aria-pressed','false');
        b.onclick = () => {
            options.forEach((btn,i) => {
                btn.setAttribute('aria-pressed', String(index===i));
                btn.classList.toggle('ar-ok', i===index && item.correct===true);
            });
            answer.replaceChildren(el('strong','',item.correct?'أحسنت. ':'فكّر مرة أخرى. '),copy('span',item.feedback));
        };
        return b;
    });
    group.append(...options,answer);
    return group;
}
function figure(title, hint) {
    const fig = el('figure','ar-figure');
    const cap = copy('figcaption',title);
    cap.append(copy('small',hint));
    fig.append(cap);
    return fig;
}
function trend(block) {
    const {series,maximum,target} = block;
    const fig = figure(block.title,block.hint);
    const plot = el('div','ar-plot');
    const result = feedback();
    const rows = series.map((point,i) => {
        const row = button('', 'ar-quarter');
        row.setAttribute('aria-label',point.aria);
        const bar = el('span','ar-bar');
        const fill = el('span');
        fill.style.width = (100*point.value/maximum)+'%';
        bar.style.setProperty('--ar-target', (100*target/maximum)+'%');
        bar.append(fill);
        row.append(el('bdi','',point.label),bar,el('bdi','',String(point.value)));
        row.onclick=()=>{
            rows.forEach((r,j)=>r.setAttribute('aria-pressed',String(i===j)));
            result.replaceChildren(copy('strong',point.result),copy('span',point.note));
        };
        return row;
    });
    plot.append(...rows);
    fig.append(plot,el('div','ar-target',block.targetLabel),result);
    rows.at(-1).onclick();
    return fig;
}
function timeline(block) {
    const fig=figure(block.title,block.hint);
    const switches=el('div','ar-switches');
    const controls=block.modes.map(m=>button(m.label));
    switches.append(...controls);
    const time=el('div','ar-times');
    time.style.setProperty('--ar-start',(100*block.modes[0].offset)+'%');
    for(const [at,label] of block.marks){
        const t=el('span'); t.append(el('bdi','',at),el('small','',label));time.append(t);
    }
    const track=el('div','ar-duration');
    track.append(time);
    const segments=block.rows.map(code=>{
        const row=el('div','ar-site');
        const bars=el('div','ar-window');
        const segment=el('span','',block.modes.at(-1).duration);
        bars.append(segment);row.append(el('bdi','',code),bars);
        track.append(row);
        return segment;
    });
    const answer=feedback();
    function update(i){
        const mode=block.modes[i];
        controls.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
        segments[0].style.marginLeft=(100*mode.offset)+'%';
        segments[0].textContent=mode.duration;
        answer.replaceChildren(copy('strong',mode.result),copy('span',mode.note));
    }
    controls.forEach((b,i)=>{b.onclick=()=>update(i)});
    fig.append(switches,track,answer);
    update(0);
    return fig;
}
function gap(block) {
    const {minimum,goal,total,step}=block;
    const fig=figure(block.title,block.hint);
    const cells=el('div','ar-cells');
    cells.setAttribute('aria-hidden','true');
    for(let i=0;i<Math.min(total/step,500);i++)cells.append(el('i'));
    const count=el('div','ar-count');
    const value=el('bdi'), percent=el('bdi');
    count.append(value,percent);
    const input=el('input','ar-slider');
    input.type='range';input.min=String(minimum);input.max=String(total);
    input.step=String(step);input.value=String(minimum);input.dir='ltr';
    input.setAttribute('aria-label',block.sliderLabel);
    const ctl=el('div','ar-preset');
    const reset=button(block.resetLabel);
    const target=button(block.targetLabel);
    const answer=feedback();
    ctl.append(reset,target);
    function update(){
        const n=Number(input.value), rate=100*n/total;
        const remaining=Math.max(0,goal-n);
        value.textContent=n+' / '+total;
        percent.textContent=rate+'%';
        input.setAttribute('aria-valuetext',n+' من '+total+'، بنسبة '+rate+'%');
        Array.from(cells.children).forEach((cell,i)=>{
            cell.className=i<n/step?'ar-met':i<goal/step?'ar-needed':'';
        });
        const primary=remaining?block.result.replace('{remaining}',remaining):n===goal?block.reached:block.above;
        const secondary=remaining?block.below.replace('{gap}',100*remaining/total):block.after.replace('{late}',total-n);
        answer.replaceChildren(copy('strong',primary),copy('span',secondary));
    }
    reset.onclick=()=>{input.value=String(minimum);update()};
    target.onclick=()=>{input.value=String(goal);update()};
    input.oninput=update;
    fig.append(count,cells,el('small','ar-key',block.key),input,ctl,answer);
    update();
    return fig;
}
// Learners can rehearse aloud or type. The draft never leaves this element.
function rehearsal(block) {
    const box=el('div','ar-rehearsal');
    const guidance=el('p','ar-privacy','تدرّب شفهيًا أو اكتب هنا. استخدم بيانات الحالة فقط. لا يُرسَل نصّك ولا يُحفظ في حسابك.');
    const makeRound=(step,index)=>{
        const round=el('div','ar-round');
        if(step.context)round.append(copy('p',step.context,'ar-update'));
        const label=el('label','ar-draft');
        const input=el('textarea','ar-words');
        input.dir='auto';
        input.rows=5;
        input.maxLength=900;
        input.autocomplete='off';
        input.spellcheck=false;
        input.setAttribute('aria-label',step.ask);
        input.placeholder=index?'عدّل توصيتك في ضوء ما عرفت…':'اكتب ما ستقوله لمشرفك…';
        label.append(copy('strong',step.ask),input);
        const compare=el('details','ar-compare');
        const list=el('div','ar-criteria');
        for(const item of step.checks){
            const row=el('label','ar-check');
            const check=el('input');
            check.type='checkbox';
            check.autocomplete='off';
            row.append(check,copy('span',item));
            list.append(row);
        }
        compare.append(el('summary','','قارن ردّك بمثال'),copy('blockquote',step.model),
            el('strong','','راجع صياغتك بنفسك'),list);
        round.append(label,compare);
        return round;
    };
    const revised=el('details','ar-second');
    revised.append(el('summary','','ظهرت معلومة جديدة. هل تغيّر توصيتك؟'),makeRound(block.rounds[1],1));
    box.append(guidance,makeRound(block.rounds[0],0),revised);
    return box;
}
const widgets={rehearsal,choice,glossary,trend,timeline,gap};
function mountBlock(block) {
    if(typeof block==='string')return copy('p',block);
    if(block.english)return english(block.english);
    if(block.quote){
        const quote=copy('blockquote',block.quote);
        if(/^[a-z]/i.test(block.quote)){quote.dir='ltr';quote.lang='en'}
        return quote;
    }
    if(block.note)return copy('p',block.note,'ar-note');
    if(Object.hasOwn(widgets,block.widget))return widgets[block.widget](block);
    throw Error('Unsupported article block');
}
function references(data){
    const refs=el('details','ar-refs');
    const list=el('ul');
    for(const [title,url] of data.refs||[]){
        let u;
        try{u=new URL(url)}catch{continue}
        if(u.protocol!=='https:'||u.username||u.password)continue;
        const link=el('a','',title);
        link.href=u.href;
        link.target='_blank';link.rel='noopener noreferrer';
        const li=el('li');li.dir='auto';li.append(link);list.append(li);
    }
    refs.append(el('summary','','المراجع'),list);
    return refs;
}
function toolsFor(root,sections,labels){
    const tools=el('div','ar-tools');
    const picker=el('details','ar-contents');
    const toggle=el('summary','','في هذه المقالة');
    const menu=el('div','ar-menu');
    const links=sections.map((section,i)=>{
        const jump=button(labels[i]);
        jump.onclick=()=>{
            picker.open=false;
            section.focus({preventScroll:true});
            section.scrollIntoView({block:'start'});
        };
        return jump;
    });
    menu.append(...links);
    picker.append(toggle,menu);
    const size=button('تكبير الخط','ar-size');
    size.setAttribute('aria-pressed','false');
    size.onclick=()=>{
        const large=root.classList.toggle('ar-large');
        size.setAttribute('aria-pressed',String(large));
        size.textContent=large?'حجم عادي':'تكبير الخط';
        picker.open=false;
    };
    picker.addEventListener('keydown',e=>{if(e.key==='Escape'){picker.open=false;toggle.focus()}});
    picker.addEventListener('focusout',e=>{if(e.relatedTarget&&!picker.contains(e.relatedTarget))picker.open=false});
    root.addEventListener('click',e=>{if(!picker.contains(e.target))picker.open=false});
    const meter=el('span','ar-progress');
    tools.append(picker,size,meter);
    let pending=0;
    const update=()=>{
        pending=0;
        const box=root.getBoundingClientRect();
        const top=tools.getBoundingClientRect().bottom;
        const range=box.height-Math.min(innerHeight,box.height);
        const read=range>0?Math.max(0,Math.min(1,-box.top/range)):1;
        meter.style.transform='scaleX('+read+')';
        let index=0;
        sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=top+48)index=i});
        links.forEach((b,i)=>b.classList.toggle('ar-current',index===i));
    };
    const queue=()=>{if(!pending)pending=requestAnimationFrame(update)};
    window.addEventListener('scroll',queue,{passive:true});
    window.addEventListener('resize',queue);
    const observer=typeof ResizeObserver==='function'?new ResizeObserver(queue):null;
    observer?.observe(root);
    queue();
    return {tools,cleanup(){
        window.removeEventListener('scroll',queue);
        window.removeEventListener('resize',queue);
        observer?.disconnect();
        if(pending)cancelAnimationFrame(pending);
    }};
}
export function mountArticle(host,data){
    const root=el('article','lesson-article');
    root.dir='rtl';root.lang='ar';
    const lead=el('div','ar-lead');
    const intro=el('div','ar-intro');
    if(data.track)intro.append(copy('p',data.track,'ar-track'));
    if(data.headline)intro.append(copy('h2',data.headline));
    if(data.subtitle)intro.append(english(data.subtitle,'ar-subtitle'));
    if(data.byline)intro.append(copy('p',data.byline,'ar-byline'));
    lead.append(intro);
    if(typeof data.cover==='string' && /^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/.test(data.cover)){
        const img=el('img','ar-picture');
        img.alt='';img.src=data.cover;img.width=418;img.height=418;
        lead.append(img);
    }else if(data.symbol==='time'){
        const clocks=el('div','ar-clocks');
        clocks.setAttribute('aria-hidden','true');
        clocks.append(el('i'),el('i'));lead.append(clocks);
    }
    const sections=data.sections.map((part,i)=>{
        const section=el('section','ar-section');
        section.tabIndex=-1;
        const title=el('h2');
        title.append(copy('span',part.title,'ar-name'));
        const number=el('span','ar-index',String(i+1).padStart(2,'0'));
        number.setAttribute('aria-hidden','true');title.prepend(number);
        section.append(title,...part.blocks.map(mountBlock));
        return section;
    });
    const end=el('span','ar-end');
    end.setAttribute('data-reading-end','');
    const {tools,cleanup}=toolsFor(root,sections,data.sections.map(s=>s.label));
    root.replaceChildren(lead,tools,
        copy('p',data.intro,'ar-opening'),...sections);
    if(data.credit)root.append(copy('p',data.credit,'ar-credit'));
    if(data.refs?.length)root.append(references(data));
    root.append(end);
    host.replaceChildren(root);
    return ()=>{cleanup();root.remove()};
}
