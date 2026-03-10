const canvas = document.getElementById("particles")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let particles=[]

for(let i=0;i<50;i++){

particles.push({

x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speed:Math.random()*0.3

})

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

ctx.fillStyle="#e3b44c"

ctx.beginPath()

ctx.arc(p.x,p.y,p.size,0,Math.PI*2)

ctx.fill()

p.y+=p.speed

if(p.y>canvas.height){
p.y=0
}

})

requestAnimationFrame(animate)

}

animate()

// Navbar scroll animation
const navbar = document.querySelector('.navbar');
const brand = document.querySelector('.brand');
const links = document.querySelectorAll('.links a');
let lastScrollTop = 0;

window.addEventListener('scroll', function() {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 50) {
    navbar.style.background = 'rgba(12, 12, 12, 0.85)';
  } else {
    navbar.style.background = 'rgba(20, 20, 20, 0.6)';
  }
  
  // Show/hide navbar based on scroll direction
  if (scrollTop > lastScrollTop && scrollTop > 100) {
    // Scrolling down - hide navbar
    navbar.style.transform = 'translateY(-100%)';
  } else {
    // Scrolling up - show navbar
    navbar.style.transform = 'translateY(0)';
  }
  
  navbar.style.transition = 'transform 0.3s ease';
  lastScrollTop = scrollTop;
});

// Navbar glow on click
if (brand) {
  brand.addEventListener('click', function() {
    brand.classList.add('glow');
    setTimeout(() => brand.classList.remove('glow'), 600);
  });
}

links.forEach(link => {
  link.addEventListener('click', function(e) {
    links.forEach(l => l.classList.remove('active-glow'));
    this.classList.add('active-glow');
    setTimeout(() => this.classList.remove('active-glow'), 500);
  });
});