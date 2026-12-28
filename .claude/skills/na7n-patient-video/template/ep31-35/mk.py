import re,json,html,importlib.util as u,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
_s=u.spec_from_file_location('sc','scripts.py');_m=u.module_from_spec(_s);_s.loader.exec_module(_m);SRC,E,CLOSE=_m.SRC,_m.E,_m.CLOSE
css=open('head.html').read()  # page style; needs the two readex-pro-*.woff2 files beside it
N={31:'الحلقة الحادية والثلاثون',32:'الحلقة الثانية والثلاثون',33:'الحلقة الثالثة والثلاثون',34:'الحلقة الرابعة والثلاثون',35:'الحلقة الخامسة والثلاثون'}
RV={31:'طبيب روماتيزم، وطبيب نساء وولادة، وطبيب كلى، ويُستأنس برأي مختص شرعي في صياغة قصة إنهاء الحمل',32:'طبيب، وطبيب جلدية، وأخصائي نفسي',33:'طبيب',34:'أخصائي نفسي، وأخصائي اجتماعي، ويُستأنس برأي مختص شرعي أو مستشار أسري في إخبار الخاطب',35:'طبيب'}
r=.1214; let=lambda x:len(re.sub(r'[^\u0621-\u064A]','',x))
mm=lambda d:f'{int(d+.5)//60}:{int(d+.5)%60:02d}'
dur={e:sum(let(s[1])*r for s in x['S'])+.42*(len(x['S'])-1)+25.466 for e,x in E.items()}
h=css+'<h1>نصوص الحلقات من 31 إلى 35</h1><p class=k>نَحْنُ | الذئبة. نصوص مقترحة، لم تُسجَّل بعد. لم يراجعها مختص، ولم تُنشر</p><div class=toc>'
for e,x in E.items(): h+=f'<p><b>{N[e]}: {x["t"]}</b><br><span>{x["msg"]} | المدة المتوقعة نحو {mm(dur[e])} دقيقة</span></p>'
h+='</div><div class=box><b>الدراسة التي استوحينا منها الحلقات</b><br>دراسة نوعية منشورة عام 2023، أجرت 25 مقابلة مع 21 مصابًا بالذئبة: 16 امرأة و5 رجال. وصفت أيضًا الحمل الذي لم يكتمل، وتغيّر الشكل، والفحوص السليمة قبل تأثر الكلى، والخوف من أن يكون المريض عبئًا فيبتعد عن الزواج، ومعرفة المريض بما يزيد أعراضه.<br>هي تصف تجارب هؤلاء المشاركين، ولا تمثّل كل المرضى، ولا تثبت أن طريقة ما تعالج المرض. رخصتها CC BY-NC-SA 4.0 (استعمال غير تجاري). لذلك أخذنا منها المواضيع وكلام المرضى بالمعنى، وأخذنا النصائح من جهات صحية ومراجع أخرى مذكورة في كل حلقة.<br><span dir=ltr>https://doi.org/10.4103/jehp.jehp_1080_22</span></div><div class=box><b>كيف تُقرأ هذه الصفحات؟</b><br>النص المشكّل هو ما ستقوله أمل. تحته فكرة الرسم المقترحة، ثم رقم المصدر والجملة الأصلية التي بُنيت عليها المعلومة. وفي آخر كل حلقة المصادر، وأسئلة للطبيب المراجع.<br>الختام واحد في الحلقات كلها: «'+CLOSE+'»</div>'
for e,x in E.items():
    keys=[]
    for s in x['S']:
        for a,_ in s[3]:
            if a not in keys: keys.append(a)
    assert len(keys)<=9,(e,len(keys))
    h+=f'<div class=ep><h1>{N[e]}: {x["t"]}</h1><p class=k>المدة المتوقعة نحو {mm(dur[e])} دقيقة، مع الختام والمصادر</p><p class=msg>الرسالة: {x["msg"]}</p>'
    for i,(t,v,vis,q) in enumerate(x['S'],1):
        h+=f'<div class=s><p class=v><i>{i}. {t}</i>{v}</p><p class=vis><b>الرسم:</b> {vis}</p>'+''.join(f'<p class="q"><b>[{keys.index(a)+1}]</b> «{html.escape(b,quote=False)}»</p>' for a,b in q)+('' if q else '<p class=n>لا معلومة طبية في هذه الجملة.</p>')+'</div>'
    h+='<h2>المصادر</h2><ol>'+''.join(f'<li>{SRC[k][0]}. {SRC[k][2]}.<br><span>{SRC[k][1]}</span></li>' for k in keys)+'</ol><div class=box><b>أسئلة للطبيب المراجع</b><br>'+'<br>'.join(x['Q'])+'<br><br><b>المراجعون المقترحون:</b> '+RV[e]+'<br><br>الاسم: .................................... التاريخ: .................... النص صحيح طبيًا: ☐ نعم ☐ يحتاج إلى تعديل</div></div>'
open('review.html','w').write(h+'</html>')
