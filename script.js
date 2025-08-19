// efek typewriter
const lines = [
  "Ada sesuatu yang manis menunggumu di halaman berikutnya…",
  "Tutup mata, tarik napas, dan siap untuk tersenyum lebih lebar "
];
const el = document.getElementById("typewriter");
let i=0, j=0, deleting=false;

function type(){
  if(i < lines.length){
    const full = lines[i];
    if(!deleting){
      el.textContent = full.slice(0, j++);
      if(j === full.length + 1){ deleting = true; setTimeout(type, 1200); return; }
    }else{
      el.textContent = full.slice(0, j--);
      if(j === 0){ deleting = false; i++; }
    }
    setTimeout(type, deleting ? 28 : 38);
  }
}
type();

// confetti
const confetti = document.querySelector(".confetti");
function makeConfetti(){
  const count = 120;
  for(let k=0;k<count;k++){
    const s = document.createElement("span");
    const left = Math.random()*100;
    const dur = 6 + Math.random()*6;
    const delay = Math.random()*2.5;
    const w = 6 + Math.random()*8;
    const hue = 320 + Math.random()*40;
    s.style.left = left + "vw";
    s.style.animationDuration = dur + "s";
    s.style.animationDelay = delay + "s";
    s.style.width = w + "px";
    s.style.height = (w*1.6) + "px";
    s.style.background = `hsl(${hue} 90% 70%)`;
    s.style.transform = `rotate(${Math.random()*360}deg)`;
    confetti.appendChild(s);
  }
}
makeConfetti();

// mini burst saat klik tombol
document.getElementById("openBtn").addEventListener("click", function(e){
  for(let n=0;n<20;n++){
    const dot = document.createElement("span");
    const rect = this.getBoundingClientRect();
    dot.style.left = (rect.left + rect.width/2 + (Math.random()-0.5)*60) + "px";
    dot.style.top = (rect.top - 10) + "px";
    dot.style.position="fixed";
    dot.style.width="6px"; dot.style.height="6px"; dot.style.borderRadius="50%";
    dot.style.background = "hsl("+(320+Math.random()*40)+" 90% 60%)";
    dot.style.animation = "burst .8s ease-out forwards";
    document.body.appendChild(dot);
    setTimeout(()=> dot.remove(), 900);
  }
});
