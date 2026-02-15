const music = document.getElementById("bgMusic");

setTimeout(()=>{
    document.querySelector(".main").classList.remove("hidden");
    music.play();
},4000);

// Slideshow
let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(()=>{
    slides[index].classList.remove("active");
    index = (index+1)%slides.length;
    slides[index].classList.add("active");
},3000);

// Love duration
const loveStart = new Date("Aug 19, 2023").getTime();

setInterval(()=>{
    const now = new Date().getTime();
    const diff = now - loveStart;
    const days = Math.floor(diff/(1000*60*60*24));
    document.getElementById("loveDuration").innerHTML =
    "Together for ❤️ "+days+" days";
},1000);

// Countdown
const valentine = new Date("Feb 14, 2026").getTime();

setInterval(()=>{
    const now = new Date().getTime();
    const diff = valentine - now;
    const days = Math.floor(diff/(1000*60*60*24));
    document.getElementById("countdown").innerHTML =
    "Countdown to Valentine's Day ❤️ "+days+" days";
},1000);

function showProposal(){
    document.getElementById("proposal").classList.remove("hidden");
}

// Celebration
function celebrate(){
    alert("She said YES ❤️ Forever Begins Now!");
}

// Floating hearts
setInterval(()=>{
    const heart=document.createElement("div");
    heart.className="heart";
    heart.innerHTML="❤️";
    heart.style.left=Math.random()*100+"vw";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),5000);
},500);

// Falling petals
setInterval(()=>{
    const petal=document.createElement("div");
    petal.className="petal";
    petal.style.left=Math.random()*100+"vw";
    document.body.appendChild(petal);
    setTimeout(()=>petal.remove(),6000);
},700);
