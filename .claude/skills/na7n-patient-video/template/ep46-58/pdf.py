# يبني ملف المراجعة PDF من review.html بمكتبة WeasyPrint، بديلًا عن pdf.js حين لا يتوفر Chromium.
# يحتاج نسختين ثابتتين من Readex Pro مثبتتين في ~/.fonts باسمي «RX latin» و«RX arabic» (وزن 400 و700، من ملفي woff2 في ../anim/ عبر fontTools.varLib.instancer)، لأن WeasyPrint يخلط حروف الخط المتغير المقسوم.
import os,re,weasyprint
os.chdir(os.path.dirname(os.path.abspath(__file__)))
h=open('review.html').read()
h=re.sub(r'@font-face\{[^}]*\}','',h)
h=re.sub(r'(font:[^;{}]*?)\bR\b',r"\1'RX latin','RX arabic','DejaVu Sans'",h)
weasyprint.HTML(string=h,base_url='.').write_pdf('na7n-46-58-scripts.pdf')
