import re,json,html
exec(open('scripts.py').read())
o=open('../ep2/mk.py').read(); css=o[o.index("h='''")+5:o.index('</style>')+8]
css=css.replace('</style>','.q.ar{direction:rtl;text-align:right}.v i{font-style:normal;display:block;font-size:10.5pt;font-weight:600;color:#6d4aa2;line-height:1.6}.ep{break-before:page}.vis{font-size:10pt;color:#6a4a1e;margin:1mm 0 0;line-height:1.6}.vis b{font-weight:600}.msg{font-size:12pt;background:#2f1b46;color:#fff;border-radius:10px;padding:3mm 5mm;margin:0 0 5mm}.toc{font-size:12.5pt}.toc p{margin:0 0 2mm}.toc span{color:#6d4aa2;font-size:10.5pt}ol{font-size:9.2pt!important}li{margin:0 0 .6mm!important;line-height:1.55}h2{margin:4mm 0 1mm!important}.box{margin-top:4mm!important;padding:3mm 5mm!important;font-size:10.5pt}.s{padding:2.4mm 4.5mm!important;margin-bottom:2.6mm!important}.v{line-height:1.95!important}.ep h1{font-size:17pt}.ep .k{margin-bottom:3mm}.msg{margin-bottom:3.5mm!important;padding:2.4mm 5mm!important}.q{font-size:8.5pt!important;line-height:1.42!important}.vis{font-size:9.6pt!important;line-height:1.5!important}</style>')
N={4:'الرابعة',5:'الخامسة',6:'السادسة',7:'السابعة'}
T3=json.load(open('../ep3/voice/tl.json')); ns={}; exec(open('../ep3/script.py').read(),ns)
let=lambda x:len(re.sub(r'[^\u0621-\u064A]','',x)); L=[T3[str(i)]['e']-T3[str(i)]['s'] for i in range(1,10)]
r=sum(L)/sum(let(s[2]) for s in ns['S'][:9]); gap=(T3['9']['s']-sum(L[:8]))/8; tail=116.484-2-T3['9']['e']
dur={e:round(2+sum(let(s[1])*r for s in x['S'])+gap*(len(x['S'])-1)+tail) for e,x in E.items()}
mm=lambda d:f'{d//60}:{d%60:02d}'
h=css+'<h1>نصوص الحلقات من الرابعة إلى السابعة</h1><p class=k>نَحْنُ | الذئبة. نص للمراجعة، لم يُسجَّل ولم يُنشر</p><div class=toc>'
for e,x in E.items(): h+=f'<p><b>الحلقة {N[e]}: {x["t"]}</b><br><span>{x["msg"]} | المدة المتوقعة نحو {mm(dur[e])} دقيقة</span></p>'
h+='</div><div class=box><b>كيف تُقرأ هذه الصفحات؟</b><br>النص المشكّل هو ما ستقوله أمل. تحته فكرة الرسم، ثم رقم المصدر والجملة الأصلية التي بُنيت عليها المعلومة. وفي آخر كل حلقة المصادر، وأسئلة للطبيب المراجع.<br>الختام واحد في الحلقات كلها: «'+CLOSE+'» ثم شاشة المصادر، والدعوة إلى زيارة الموقع والإعجاب والتعليق والمشاركة.</div>'
for e,x in E.items():
    keys=[]
    for s in x['S']:
        for a,_ in s[3]:
            if a not in keys: keys.append(a)
    assert len(keys)<=9,(e,len(keys))
    h+=f'<div class=ep><h1>الحلقة {N[e]}: {x["t"]}</h1><p class=k>المدة المتوقعة نحو {mm(dur[e])} دقيقة، مع الختام والمصادر</p><p class=msg>الرسالة: {x["msg"]}</p>'
    for i,(t,v,vis,q) in enumerate(x['S'],1):
        h+=f'<div class=s><p class=v><i>{i}. {t}</i>{v}</p><p class=vis><b>الرسم:</b> {vis}</p>'+''.join(f'<p class="q{" ar" if re.search("[\u0621-\u064a]",b) else ""}"><b>[{keys.index(a)+1}]</b> «{html.escape(b,quote=False)}»</p>' for a,b in q)+('' if q else '<p class=n>لا معلومة طبية في هذه الجملة.</p>')+'</div>'
    h+='<h2>المصادر</h2><ol>'+''.join(f'<li>{SRC[k][0]}. {SRC[k][2]}.<br><span>{SRC[k][1]}</span></li>' for k in keys)+'</ol><div class=box><b>أسئلة للطبيب المراجع</b><br>'+'<br>'.join(x['Q'])+'<br><br>الاسم: .................................... التاريخ: .................... النص صحيح طبيًا: ☐ نعم ☐ يحتاج إلى تعديل</div></div>'
    print(e,dur[e],mm(dur[e]),len(keys))
open('review.html','w').write(h+'</html>')
