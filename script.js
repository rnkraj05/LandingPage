// Smooth Scroll Effect

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener('click', function(e){

e.preventDefault();

document.querySelector(this.getAttribute('href'))
.scrollIntoView({
behavior:'smooth'
});

});

});


// Scroll Reveal Animation

const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add('show');

}

});

});

const hiddenElements = document.querySelectorAll(
'.card, .review-card, .price-card, .benefit-container div'
);

hiddenElements.forEach(el => observer.observe(el));


// Navbar Shadow on Scroll

window.addEventListener('scroll', () => {

const header = document.querySelector('header');

if(window.scrollY > 50){

header.style.boxShadow =
'0 5px 15px rgba(0,0,0,0.15)';

}
else{

header.style.boxShadow =
'0 2px 10px rgba(0,0,0,0.1)';

}

});


// Hero Button Animation

const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {

btn.addEventListener('mouseenter', () => {

btn.style.transform = 'scale(1.05)';

});

btn.addEventListener('mouseleave', () => {

btn.style.transform = 'scale(1)';

});

});