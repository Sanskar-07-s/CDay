let lines = [
  "Hey Sakshi! 🍫 I have a sweet surprise for you 🥰",
  "Chocolate Day is here... Do you want to see it? 💖",
  "Click Yes if you want a chocolate surprise 🍫💗"
];

let shayaris = [
  "Tere bina meri zindagi hai adhoori 💖\nTere saath har lamha hai poori. 🌸",
  "Har pal tu mere saath ho, 💞\nJaise chocolate me meetha sa raaz ho. 🍫",
  "Tera muskurana meri duniya hai, 🥰\nTere liye har din special hai. 💖"
];

let index = 0;         // for chocolate lines
let shayariIndex = 0;  // for shayaris

// Start Chocolate Lines
function startChocolate(){
  document.getElementById("popup1").classList.remove("show");
  document.getElementById("chocoBox").classList.add("show");
  showLine();
}

// Typing animation for chocolate lines
function showLine() {
  const text = lines[index];
  const chocoText = document.getElementById("chocoText");
  chocoText.innerHTML = "";
  let i = 0;
  const typing = setInterval(() => {
    if(i<text.length){
      chocoText.innerHTML += text[i]===" " ? "&nbsp;" : text[i];
      i++;
    } else clearInterval(typing);
  },50);
}

// Yes click → next line or show shayari
function chocoYes(){
  index++;
  if(index < lines.length){
    showLine();
  } else {
    document.getElementById("chocoBox").classList.remove("show");
    showNextShayari();
  }
}

// No click
function chocoNo(){
  alert("Oh no 😢 But I respect your feelings 💔");
}

// Show each shayari one by one
function showNextShayari(){
  if(shayariIndex >= shayaris.length){
    // All shayaris done → show Heart Box
    showHeartBox();
    return;
  }

  const text = shayaris[shayariIndex];
  shayariIndex++;
  const shayariText = document.getElementById("shayariText");
  shayariText.innerHTML = "";
  document.getElementById("shayariBox").classList.add("show");

  let i = 0;
  const typing = setInterval(()=>{
    if(i < text.length){
      shayariText.innerHTML += text[i]==="\n" ? "<br>" : text[i];
      i++;
    } else clearInterval(typing);
  }, 50);
}

// Close shayari and go to next one
function closeShayari(){
  document.getElementById("shayariBox").classList.remove("show");
  showNextShayari(); // show next shayari if available
}

// Show Heart Box + floating hearts/chocolates + cartoon
function showHeartBox(){
  const box = document.getElementById("heartBox");
  box.classList.add("show");
  document.getElementById("chocoCartoon").style.display = "block";

  for(let i=0;i<30;i++){
    setTimeout(()=>{
      let heart = document.createElement("div");
      heart.innerText = ["💖","💗","🍫"][Math.floor(Math.random()*3)];
      heart.className = Math.random()>0.5 ? "heart" : "chocoFloat";
      heart.style.left = Math.random()*100 + "vw";
      heart.style.fontSize = (Math.random()*30+20) + "px";
      document.body.appendChild(heart);
      setTimeout(()=>heart.remove(),4000);
    }, i*100);
  }
}

// WhatsApp Reply
function sendWhatsApp(){
  let msg = document.getElementById("replyMsg").value;
  if(msg.trim()===""){ alert("Please type something!"); return;}
  window.open(`https://wa.me/919209966816?text=${encodeURIComponent(msg)}`, '_blank');
}

// Floating hearts & chocolates
setInterval(()=>{
  let heart = document.createElement("div");
  heart.innerText = ["💖","💗","🍫"][Math.floor(Math.random()*3)];
  heart.className = Math.random()>0.5 ? "heart" : "chocoFloat";
  heart.style.left = Math.random()*100 + "vw";
  heart.style.fontSize = (Math.random()*25+15)+"px";
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),5000);
},500);
