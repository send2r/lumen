const $ = id => document.getElementById(id);
const frames = [
  ['Hark','warp','Warp','Violet beads forming a luminous radial pattern'],
  ['Hark','sand','Sand Dollar','A circle of intertwined green loops'],
  ['Hark','quad','Quad','Cyan and green contours repeating into the distance'],
  ['Hark','spiral','Spiral','Pink lights tracing a spiral'],
  ['VU Meter','vu','Tape Deck','Warm backlit stereo dials with analog needles'],
  ['VU Meter','accu','Accuphase','Twin black power meters with gold markings'],
  ['VU Meter','led','LED Studio','Two rows of green stereo level LEDs'],
  ['Spectrum Analyzer','spectrum','Stereo','Dual segmented frequency displays with floating peaks'],
  ['Retro','retro','Ten bands','Pale green phosphor bars on a dark background'],
  ['MilkDrop','milk','projectM','Interlaced ribbons of red and green light']
];
let current = 0;
const rail = document.querySelector('.rail');
for (const title of new Set(frames.map(f=>f[0]))) {
  const index = frames.findIndex(f=>f[0]===title);
  const button = document.createElement('button');
  button.innerHTML = '<img alt="" src="assets/'+frames[index][1]+'.webp"><span>'+title+'</span>';
  button.onclick = () => show(index);
  rail.append(button);
}
function show(i) {
  current = (i + frames.length) % frames.length;
  const [title, file, label, description] = frames[current];
  $('shot').src = 'assets/'+file+'.webp';
  $('shot').alt = description;
  $('shot').className = title === 'Hark' ? 'beads' : '';
  $('count').textContent = String(current+1).padStart(2,'0')+' / '+frames.length;
  $('name').textContent = title+' · '+label;
  for(const b of rail.children) b.setAttribute('aria-pressed',b.textContent===title);
}
$('prev').onclick = () => show(current-1);
$('next').onclick = () => show(current+1);
show(0);
for (const b of document.querySelectorAll('[data-mode]')) b.onclick = () => {
  const mode = b.dataset.mode;
  $('libraryShot').src = 'assets/'+mode+'.webp';
  $('libraryShot').alt = mode==='dark' ? 'Dark library with artwork tiles' : 'Light song list with blue controls';
  for (const item of b.parentElement.children) item.setAttribute('aria-pressed',item===b);
};
const share = $('share');
const link = 'https://send2r.github.io/lumen/';
if (navigator.share || navigator.clipboard) {
  share.hidden = false;
  if (!navigator.share) share.textContent = 'Copy Lumen link';
  share.onclick = async () => {
    try {
      if (navigator.share) {
        await navigator.share({title:'Lumen for Mac',url:link});
      } else {
        await navigator.clipboard.writeText(link);
        share.textContent='Link copied';
        setTimeout(()=>share.textContent='Copy Lumen link',2200);
      }
    } catch (error) {
      if (error.name !== 'AbortError') window.prompt('Copy this link',link);
    }
  };
}
