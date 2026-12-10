// Original two-path probability example. No exam, account or API data.
export function jointProbability(a,b){
 if(!Number.isFinite(a)||!Number.isFinite(b)||a<0||a>100||b<0||b>100)return null;
 return a*b/100;
}
const root=document.getElementById('pmp-risk-lab');
if(root){
 const ar=document.documentElement.lang==='ar';
 const a=root.querySelector('#risk-a'),b=root.querySelector('#risk-b'),target=root.querySelector('#risk-target'),value=root.querySelector('#risk-success'),late=root.querySelector('#risk-late'),status=root.querySelector('#risk-status'),bar=root.querySelector('#risk-bar'),marker=root.querySelector('#risk-marker');
 function update(){
  const x=Number(a.value),y=Number(b.value),t=Number(target.value),p=jointProbability(x,y);
  if(p===null||!Number.isFinite(t))return;
  for(const [input,n] of [[a,x],[b,y],[target,t]]){root.querySelector('output[for="'+input.id+'"]').textContent=n+'%';input.setAttribute('aria-valuetext',n+'%');}
  value.textContent=p.toFixed(2)+'%';late.textContent=(100-p).toFixed(2)+'%';bar.style.width=p+'%';marker.style.left=t+'%';root.dataset.met=String(p>=t);
  status.textContent=ar?(p>=t?'تحقق مستوى الاحتمال المطلوب وفق النموذج.':'لم يتحقق مستوى الاحتمال المطلوب.'):(p>=t?'The required probability is met in this model.':'The required probability is not met.');
 }
 for(const input of [a,b,target])input.addEventListener('input',update);
 root.querySelector('#risk-reset').addEventListener('click',()=>{a.value='80';b.value='80';target.value='80';update();});
 update();
}
