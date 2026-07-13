// AuraHome Premium Animations

document.addEventListener("DOMContentLoaded", () => {


const reveals = document.querySelectorAll(".reveal");


const observer = new IntersectionObserver((entries)=>{


entries.forEach((entry)=>{


if(entry.isIntersecting){

entry.target.classList.add("active");

}


});


},{
threshold:0.15
});



reveals.forEach((item)=>{

observer.observe(item);

});





// Header blur effect on scroll

const header = document.querySelector(".header");


window.addEventListener("scroll",()=>{


if(window.scrollY > 50){

header.style.background="rgba(0,0,0,0.75)";

}

else{

header.style.background="rgba(0,0,0,0.35)";

}


});





// Button smooth scroll

const shopButton = document.querySelector(".primary");


if(shopButton){

shopButton.addEventListener("click",()=>{


document.querySelector(".featured")
.scrollIntoView({

behavior:"smooth"

});


});

}



});
