import re,json,html
exec(open('../ep4-7/mk.py').read().split("N={4:")[0].replace("exec(open('scripts.py').read())","import importlib.util as u;_s=u.spec_from_file_location('sc','scripts.py');_m=u.module_from_spec(_s);_s.loader.exec_module(_m);globals().update({k:getattr(_m,k) for k in('SRC','E','CLOSE')})"))
N={6:'السادسة',8:'الثامنة',9:'التاسعة',10:'العاشرة'}; mm=lambda d:f'{int(d+.5)//60}:{int(d+.5)%60:02d}'
T={e:json.load(open(f'../ep{e}/voice/tl.json')) for e in E}
tot={e:T[e]['T'] for e in E}
h=css+'<h1>نصوص الحلقات 6 و8 و9 و10</h1><p class=k>نَحْنُ | الذئبة. نص مسجَّل بصوت أمل، ينتظر مراجعة طبيب، ولم يُنشر</p><div class=toc>'
for e,x in E.items(): h+=f'<p><b>الحلقة {N[e]}: {x["t"]}</b><br><span>{x["msg"]} | المدة مع الختام والمصادر {mm(tot[e])} دقيقة</span></p>'
h+='</div><div class=box><b>كيف تُقرأ هذه الصفحات؟</b><br>النص المشكّل هو ما تقوله أمل. تحته فكرة الرسم المقترحة، ثم رقم المصدر والجملة الأصلية التي بُنيت عليها المعلومة. وفي آخر كل حلقة المصادر، وأسئلة للطبيب المراجع.<br>الختام واحد في الحلقات كلها: «'+CLOSE+'»</div>'
for e,x in E.items():
    keys=[]
    for s in x['S']:
        for a,_ in s[3]:
            if a not in keys: keys.append(a)
    assert len(keys)<=9
    h+=f'<div class=ep><h1>الحلقة {N[e]}: {x["t"]}</h1><p class=k>المدة {mm(tot[e])} دقيقة، مع الختام والمصادر</p><p class=msg>الرسالة: {x["msg"]}</p>'
    for i,(t,v,vis,q) in enumerate(x['S'],1):
        h+=f'<div class=s><p class=v><i>{i}. {t}</i>{v}</p><p class=vis><b>الرسم:</b> {vis}</p>'+''.join(f'<p class="q{" ar" if re.search("[\u0621-\u064a]",b) else ""}"><b>[{keys.index(a)+1}]</b> «{html.escape(b,quote=False)}»</p>' for a,b in q)+('' if q else '<p class=n>لا معلومة طبية في هذه الجملة.</p>')+'</div>'
    h+='<h2>المصادر</h2><ol>'+''.join(f'<li>{SRC[k][0]}. {SRC[k][2]}.<br><span>{SRC[k][1]}</span></li>' for k in keys)+'</ol><div class=box><b>أسئلة للطبيب المراجع</b><br>'+'<br>'.join(x['Q'])+'<br><br>الاسم: .................................... التاريخ: .................... النص صحيح طبيًا: ☐ نعم ☐ يحتاج إلى تعديل</div></div>'
    print(e,mm(tot[e]),len(keys))
open('review.html','w').write(h+'</html>')
