// Build a single, offline instructor edition without changing the repository files.
import {readFileSync,writeFileSync} from 'node:fs';
const read = file => readFileSync(new URL(file,import.meta.url));
const text = file => read(file).toString('utf8');
const embed = (name, mime) => 'data:'+mime+';base64,'+read(name).toString('base64');
const styles=text('studio.css').replace(/plex-(regular|semibold)\.ttf/g,font=>embed(font,'font/ttf'));
const studio=text('studio.js')
  .replace('media/space.mp4',()=>embed('media/space.mp4','video/mp4'))
  .replace('media/cover.jpg',()=>embed('media/cover.jpg','image/jpeg'))
  .replace('media/strip.jpg',()=>embed('media/strip.jpg','image/jpeg'));
const html=text('index.html')
  .replace('href="../../"','href="https://tamayuz10x.com/"')
  .replace('<link rel="stylesheet" href="studio.css">',()=>'<style>'+styles+'</style>\n<!--\n'+text('OFL.txt')+'\n-->')
  .replace('<script src="player.js"></script>',()=>'<script>'+text('player.js')+'</script>')
  .replace('<script src="studio.js"></script>',()=>'<script>'+studio+'</script>');
if((html.match(/<\/script>/gi)||[]).length!==2 || html.includes('src="studio.js"'))throw Error('Unexpected script boundary');
writeFileSync(process.argv[2]||'Tamayuz-Video-Studio.html',html,{flag:'wx'});
