"""Owner-approved LinkedIn video post. Usage: python3 -I post_li_video.py VIDEO CAPTION TITLE [--publish]; dry run without --publish."""
import sys,time,json,math,importlib.util
from pathlib import Path
sp=importlib.util.spec_from_file_location('li','/home/user/dw-state/automation/daily-wisdom/post_linkedin.py');li=importlib.util.module_from_spec(sp);sp.loader.exec_module(li)
v,cap,title=sys.argv[1:4];data=Path(v).read_bytes();text=li.escape(Path(cap).read_text(encoding='utf-8').strip())
if '--publish' not in sys.argv: print(json.dumps({'dry_run':True,'bytes':len(data),'chars':len(text),'title':title},ensure_ascii=False));sys.exit()
owner,name=li.person_urn();print('author',name)
_,_,r=li.call('POST',li.API+'/rest/videos?action=initializeUpload',body={'initializeUploadRequest':{'owner':owner,'fileSizeBytes':len(data),'uploadCaptions':False,'uploadThumbnail':False}})
val=r['value'];vid=val['video'];tags=[]
for p in val['uploadInstructions']:
    _,h,_=li.call('PUT',p['uploadUrl'],data=data[p['firstByte']:p['lastByte']+1],headers={'Content-Type':'application/octet-stream'})
    tags.append({k.lower():x for k,x in h.items()}['etag'].strip('"'))
li.call('POST',li.API+'/rest/videos?action=finalizeUpload',body={'finalizeUploadRequest':{'video':vid,'uploadToken':val.get('uploadToken',''),'uploadedPartIds':tags}})
from urllib.parse import quote
for _ in range(30):
    _,_,q=li.call('GET',li.API+'/rest/videos?ids=List('+quote(vid,safe='')+')');s=q['results'][vid]
    if s.get('status') in('AVAILABLE','PROCESSING_FAILED'):break
    time.sleep(3)
print('video',vid,s.get('status'))
if s.get('status')!='AVAILABLE': sys.exit('video not ready; nothing posted')
st,h,_=li.call('POST',li.API+'/rest/posts',body={'author':owner,'commentary':text,'visibility':'PUBLIC','distribution':{'feedDistribution':'MAIN_FEED','targetEntities':[],'thirdPartyDistributionChannels':[]},'content':{'media':{'title':title,'id':vid}},'lifecycleState':'PUBLISHED','isReshareDisabledByAuthor':False})
i={k.lower():x for k,x in h.items()}.get('x-restli-id');print(json.dumps({'ok':st==201,'post_id':i,'url':f'https://www.linkedin.com/feed/update/{i}/'}))
