const CAST={
 doctor:{kind:'doctor',coat:['#dfe6ee','#9aa6bc','#ffffff'],pants:['#2f3a56','#181f33','#4d5c82'],shirt:'#4f8fb0',hair:['#4a3128','#24150f','#7a5644'],beard:['#4a3128','#24150f','#6a4838'],steth:true,long:true},
 daughter:{kind:'daughter',cuff:['#f2cf8a','#b98a3e','#ffe6b0'],hair:null,browc:'#4a2c20',coat:['#c8673c','#7c3720','#ee9460'],pants:['#4a2c28','#281512','#6e4640'],veil:['#e2a33c','#9a641a','#ffcb6a'],long:true},
 mother:{kind:'mother',cuff:['#d9c3dc','#8f6f94','#f3e4f5'],trim:'#d9c3dc',browc:'#4a3530',coat:['#3f7468','#1f443c','#67a494'],pants:['#243a36','#10211e','#3a5c55'],veil:['#8a5a86','#52304f','#b787b2'],long:true},
 father:{kind:'father',browc:'#8d8780',coat:['#a98d66','#685238','#d6bb90'],pants:['#4d4238','#2a231d','#726252'],hair:['#d9d6d0','#96928c','#ffffff'],beard:['#e4e1da','#a09c95','#ffffff'],glasses:true,shirt:'#f0e8d8'}};
function chair(x,y,d){g.save();g.translate(x,y);g.scale(d,1);for(const p of ['M-96 -440 h22 v440 h-22 Z','M-96 -222 h210 v24 h-210 Z','M92 -200 h20 v200 h-20 Z','M-96 -440 h60 v24 h-60 Z'])solid(P(p),['#57432f','#2e2218','#7a604a'],[-96,-440,210,440]);g.restore()}
