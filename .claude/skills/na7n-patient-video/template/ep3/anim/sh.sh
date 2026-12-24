# sh.sh out cols width t1,t2.. (scene time) ; renders in 3 parallel parts
o=$1;c=$2;w=$3;IFS=, read -ra T <<<"$4"; rm -rf p; mkdir p; n=${#T[@]}
cat > one.js <<'J'
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),g=await b.newPage({viewport:{width:1080,height:1920}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+process.cwd()+'/index.html');await g.evaluate(()=>init());for(const a of process.argv.slice(2)){const [i,t]=a.split(':');await g.evaluate(t=>render(t),+t+2);await g.screenshot({path:`p/${i.padStart(3,'0')}.png`})}await b.close()})()
J
for k in 0 1 2; do A=(); for((i=k;i<n;i+=3));do A+=("$i:${T[i]}");done; [ ${#A[@]} -gt 0 ] && node one.js "${A[@]}" & done; wait
../../film/be/bin/python ../../film/sheet.py $o $c $w p/*.png | tail -1
