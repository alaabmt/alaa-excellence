"""Direct YouTube Data API v3 upload. The proxy adds the Authorization header; no token is read or printed here.
Usage: python3 -I post_yt_video.py check
       python3 -I post_yt_video.py upload VIDEO DESCRIPTION.txt TITLE [--privacy unlisted|private|public] [--publish]   (dry run without --publish)
       python3 -I post_yt_video.py thumb-set VIDEO_ID IMAGE | thumb-check VIDEO_ID   (always do both after processing; then look at the image)"""
import json,sys,time,urllib.request,urllib.error
from pathlib import Path
CHANNEL='UCoiJ-22lzB20Q6sf_r7BF4Q'  # @tamayuz10x
API='https://www.googleapis.com'
def call(m,u,data=None,h={}):
    try:
        with urllib.request.urlopen(urllib.request.Request(u,data=data,method=m,headers=h),timeout=300) as r: return r.status,dict(r.headers),r.read()
    except urllib.error.HTTPError as e: return e.code,dict(e.headers),e.read()
def check():
    s,_,b=call('GET',API+'/youtube/v3/channels?part=id,snippet&mine=true'); d=json.loads(b)
    if s!=200: print('NOT CONNECTED',s,d.get('error',{}).get('errors',[{}])[0].get('reason'),'|',d.get('error',{}).get('message','')[:160]); return False
    ids=[(c['id'],c['snippet']['title']) for c in d.get('items',[])]; ok=any(i==CHANNEL for i,_ in ids); print('connected' if ok else 'WRONG CHANNEL',ids); return ok
def video(i):
    s,_,b=call('GET',API+f'/youtube/v3/videos?part=snippet,status,processingDetails,contentDetails&id={i}'); d=json.loads(b)
    if s!=200 or not d.get('items'): sys.exit(f"cannot read video: {s} {d.get('error',{}).get('message','not found')[:160]}")
    return d['items'][0]
def thumb_state(i):
    v=video(i); t=v['snippet']['thumbnails']; out={'custom':v['contentDetails'].get('hasCustomThumbnail'),'shorts_9x16':t.get('shortsAspectRatio'),'processing':v.get('processingDetails',{}).get('processingStatus'),'privacy':v['status']['privacyStatus'],'right_channel':v['snippet']['channelId']==CHANNEL}
    print(json.dumps(out,ensure_ascii=False)); return out
a=sys.argv[1:]
if a[:1]==['thumb-check']: sys.exit(0 if thumb_state(a[1])['custom'] else 1)
if a[:1]==['thumb-set']:  # VIDEO_ID IMAGE ; only after processing succeeded, then read back
    st=thumb_state(a[1])
    if st['processing']!='succeeded' or not st['right_channel']: sys.exit('not set: video still processing or wrong channel')
    img=Path(a[2]).read_bytes(); s,_,b=call('POST',API+'/upload/youtube/v3/thumbnails/set?uploadType=media&videoId='+a[1],img,{'Content-Type':'image/png' if a[2].endswith('.png') else 'image/jpeg'})
    d=json.loads(b or b'{}'); print('set',s,d.get('error',{}).get('message','')[:200])
    if s!=200: sys.exit(1)
    time.sleep(8); sys.exit(0 if thumb_state(a[1])['custom'] else 'uploaded but not confirmed yet: run thumb-check again')
if a[:1]==['check']: sys.exit(0 if check() else 1)
_,v,desc,title=a[:4]; priv=a[a.index('--privacy')+1] if '--privacy' in a else 'unlisted'; data=Path(v).read_bytes(); text=Path(desc).read_text(encoding='utf-8').strip()
assert len(title)<=100 and len(text.encode())<=5000 and not set('<>')&set(title+text) and priv in('unlisted','private','public')
print(json.dumps({'title':title,'bytes':len(data),'privacy':priv,'description_chars':len(text)},ensure_ascii=False))
if '--publish' not in a: sys.exit('dry run; nothing sent')
if '--unchecked-private' in a:  # read quota exhausted: channel cannot be checked first, so only a private upload is allowed
    if priv!='private': sys.exit('unchecked upload must be private')
elif not check(): sys.exit('not uploaded')
body={'snippet':{'title':title,'description':text,'categoryId':'27','defaultLanguage':'ar','defaultAudioLanguage':'ar'},'status':{'privacyStatus':priv,'selfDeclaredMadeForKids':False}}
s,h,b=call('POST',API+'/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',json.dumps(body).encode(),{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':'video/mp4','X-Upload-Content-Length':str(len(data))})
loc={k.lower():x for k,x in h.items()}.get('location')
if s!=200 or not loc: sys.exit(f'upload not started: {s} {b[:300]!r}')
s,_,b=call('PUT',loc,data,{'Content-Type':'video/mp4'}); d=json.loads(b or b'{}')
print(json.dumps({'http':s,'id':d.get('id'),'status':d.get('status'),'right_channel':d.get('snippet',{}).get('channelId')==CHANNEL,'channel':d.get('snippet',{}).get('channelTitle'),'url':f"https://youtu.be/{d.get('id')}" if d.get('id') else None,'error':d.get('error',{}).get('message')},ensure_ascii=False))
