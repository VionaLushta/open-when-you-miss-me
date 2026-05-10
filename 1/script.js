const text = `

you make ordinary days feel special.

and somehow,
everything feels softer
when you're around 🤍

`;

let i = 0;

const typing = document.getElementById("typing");

function typeWriter(){

  if(typing){

    if(i < text.length){

      typing.innerHTML += text.charAt(i);

      i++;

      setTimeout(typeWriter,40);

    }

  }

}

if(typing){

  typeWriter();

}

const images = [

  "https://picsum.photos/700/500?1",
  "https://picsum.photos/700/500?2",
  "https://picsum.photos/700/500?3",
  "https://picsum.photos/700/500?4",
  "https://picsum.photos/700/500?5"

];

let current = 0;

const slider = document.getElementById("slider-image");

function nextSlide(){

  current++;

  if(current >= images.length){

    current = 0;

  }

  slider.src = images[current];

}

function prevSlide(){

  current--;

  if(current < 0){

    current = images.length - 1;

  }

  slider.src = images[current];

}