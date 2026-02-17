const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let index = 0;
let autoSlide;

// Show slide
function showSlide(i){
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[i].classList.add("active");
    dots[i].classList.add("active");
}

// Next slide
function nextSlide(){
    index++;
    if(index >= slides.length) index = 0;
    showSlide(index);
}

// Prev slide
function prevSlide(){
    index--;
    if(index < 0) index = slides.length - 1;
    showSlide(index);
}

// Button events
next.addEventListener("click", ()=>{
    nextSlide();
    resetAuto();
});

prev.addEventListener("click", ()=>{
    prevSlide();
    resetAuto();
});

// Dot click
dots.forEach((dot,i)=>{
    dot.addEventListener("click", ()=>{
        index = i;
        showSlide(index);
        resetAuto();
    });
});

// Auto slide
function startAuto(){
    autoSlide = setInterval(nextSlide,4000);
}

function resetAuto(){
    clearInterval(autoSlide);
    startAuto();
}

startAuto();



