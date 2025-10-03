const carousel = document.querySelector(".carousel-section");
const desc = document.querySelector(".description");
const btn = document.querySelector(".btn");
let index = 0;

const imageList = [
  {
    src: "../images/AlanTuring.jpg",
    desc: "Alan Turing, the father of AI.",
  },
  {
    src: "../images/ArthurSamuel.jpg",
    desc: "Arthur Samuel and his checkers program.",
  },
  {
    src: "../images/JohnMcharthy-LISP.jpg",
    desc: "April 16- John McCarthy and LISP.",
  },
  {
    src: "../images/Dendral.jpg",
    desc: "Dendral - An early expert system.",
  },
  {
    src: "../images/ELIZA.png",
    desc: "ELIZA- The first chatbot.",
  },
  {
    src: "../images/deepbluee.webp",
    desc: "IBM deep blue",
  },
  {
    src: "../images/siri.jpg",
    desc: "Siri - Apple's virtual assistant.",
  },
];

imageList.forEach((item, i) => {
  const img = document.createElement("img");
  img.src = item.src;
  img.alt = `Image ${i + 1}`;
  if (i === 0) img.classList.add("active");
  carousel.insertBefore(img, desc);
});

const images = document.querySelectorAll(".carousel-section img");

function showImage(i) {
  images.forEach((img) => img.classList.remove("active"));
  images[i].classList.add("active");
  desc.textContent = imageList[i].desc;
}

btn.addEventListener("click", () => {
  console.log("Button clicked");
  index = (index + 1) % images.length;
  showImage(index);
});

showImage(index);
