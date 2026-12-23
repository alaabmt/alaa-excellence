"""Direct Meta Graph API publishing for owner-approved videos (Facebook Page + linked Instagram). No third party.
  python3 -I post_meta_video.py check
  python3 -I post_meta_video.py facebook VIDEO CAPTION TITLE COVER [--publish]
  python3 -I post_meta_video.py instagram FB_VIDEO_ID CAPTION [--publish]
Needs a PAGE access token saved as the network secret for graph.facebook.com. It is never read or printed here."""
import json,sys,time,uuid,urllib.request,urllib.error
from urllib.parse import urlencode
from pathlib import Path
API='https://graph.facebook.com/v26.0'
def call(m,p,q=None,data=None,ct=None,fatal=True):
    u=API+p+('?'+urlencode(q) if q else ''); r=urllib.request.Request(u,data=data,method=m,headers={'Content-Type':ct} if ct else {})
    try:
        with urllib.request.urlopen(r,timeout=300) as x: return json.loads(x.read())
    except urllib.error.HTTPError as e:
        msg=e.read().decode('utf-8','replace')[:500]
        if fatal: sys.exit(f'Meta API error {e.code} on {m} {p}: {msg}')
        return {'error':msg}
def multipart(fields,files):
    b=uuid.uuid4().hex; o=bytearray()
    for k,v in fields.items(): o+=f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    for k,(p,t) in files.items(): o+=f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{Path(p).name}"\r\nContent-Type: {t}\r\n\r\n'.encode()+Path(p).read_bytes()+b'\r\n'
    return bytes(o+f'--{b}--\r\n'.encode()),f'multipart/form-data; boundary={b}'
def page():
    # "category" exists only on Pages, so a user or system-user token fails here instead of posting to the wrong place
    return call('GET','/me',{'fields':'id,name,category,instagram_business_account{id,username}'})
def main():
    a=sys.argv[1:]; pub='--publish' in a; a=[x for x in a if x!='--publish']
    if a[0]=='check':
        p=page(); print(json.dumps(p,ensure_ascii=False)); ig=p.get('instagram_business_account')
        if ig: print('instagram limit',json.dumps(call('GET',f"/{ig['id']}/content_publishing_limit",{'fields':'quota_usage,config'},fatal=False)))
        else: print('no Instagram professional account is visible to this token')
    elif a[0]=='facebook':
        v,c,t,cover=a[1:5]; text=Path(c).read_text(encoding='utf-8').strip()
        if not pub: print(json.dumps({'dry_run':True,'bytes':Path(v).stat().st_size,'chars':len(text),'cover':Path(cover).exists()})); return
        p=page(); d,ct=multipart({'title':t,'description':text,'published':'true'},{'source':(v,'video/mp4'),'thumb':(cover,'image/png')})
        print(json.dumps({'page':p['name'],**call('POST',f"/{p['id']}/videos",data=d,ct=ct)},ensure_ascii=False))
    elif a[0]=='instagram':
        text=Path(a[2]).read_text(encoding='utf-8').strip()
        if not pub: print(json.dumps({'dry_run':True,'chars':len(text)})); return
        ig=page()['instagram_business_account']; src=call('GET','/'+a[1],{'fields':'source'})['source']
        form=lambda q:dict(data=urlencode(q).encode(),ct='application/x-www-form-urlencoded')
        k=call('POST',f"/{ig['id']}/media",**form({'media_type':'REELS','video_url':src,'caption':text,'thumb_offset':500,'share_to_feed':'true'}))['id']
        for _ in range(60):
            s=call('GET','/'+k,{'fields':'status_code,status'})
            if s['status_code']!='IN_PROGRESS': break
            time.sleep(5)
        if s['status_code']!='FINISHED': sys.exit('not published: '+json.dumps(s))
        m=call('POST',f"/{ig['id']}/media_publish",**form({'creation_id':k}))['id']; print(json.dumps({'account':ig['username'],**call('GET','/'+m,{'fields':'id,permalink'})}))
main()
