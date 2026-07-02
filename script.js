const words=['US CMA Candidate','Stock Market Investor','Finance Enthusiast','Content Creator'];let i=0,j=0,f=true;
function tick(){let t=words[i];document.getElementById('typing').textContent=t.slice(0,j);if(f){j++;if(j>t.length)f=false}else{j--;if(j<0){f=true;i=(i+1)%words.length}}setTimeout(tick,f?120:60)}tick();
window.onscroll=()=>{let h=document.documentElement;document.getElementById('progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100+'%';}
document.getElementById('theme').onclick=()=>document.body.classList.toggle('light');
function speakResume(){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance('Hello. I am Shinesh Kannan P. I am pursuing B Com Strategic Finance at Saint Joseph College Autonomous Trichy. I am a US CMA candidate, finance enthusiast, stock market investor and content creator.');speechSynthesis.speak(u);}
