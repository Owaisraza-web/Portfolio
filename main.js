//Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobilemenubtn");
const navLinks = document.getElementById("navLinks");

mobileMenuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  mobileMenuBtn.innerHTML = navLinks.classList.contains("active")
    ? '<i class="fas fa-times"></i>'
    : '<i class="fas fa-bars"></i>';
});

//Colse mobile menu when clicking a link

document.querySelectorAll(".nav-Links a").forEach((link) => {
  link.addEventListner("click", () => {
    navLinks.classList.remove("active");
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

//Header scroll effect

let lastScroll = 0;
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll <= 100) {
    header.classList.remove("hidden");
    return;
  }

  if (currentScroll > lastScroll && currentScroll > 100) {
    //scroll down
    header.classList.add("hidden");
  } else {
    header.classList.remove("hidden");
  }

  lastScroll = currentScroll;
});

//Scroll Animation for elements

const animateOnScroll = () => {
  const elements = document.querySelectorAll(".animate-on-scroll");
  console.log(elements)

  elements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.1;

    if (elementPosition < screenPosition) {
      element.classList.add("animated");

      //Animate progress bars

      if (element.classList.contains('skill-card')) {
        const ProgressFill = element.querySelector('.skill-progress');
        if (ProgressFill) {
          const width = ProgressFill.getAttribute('data-width');
          setTimeout(() => {
           ProgressFill.style.width = width + "%";

          }, 300);
        }
      }
    }
  });
};

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);

//Form Submission

const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  //Get from values

  const name = contactForm.querySelector("#name").value;
  const email = contactForm.querySelector("#email").value;
  const message = contactForm.querySelector("#message").value;

  //Here you would typically send the form data to a server
  //For demo, we'll justshow an alert

  alert(
    `Thnak You For Your Message, ${name}! I'll get back to you soon at ${email}.`
  );

  //Rest form
  contactForm.rest();
});

//Initialize animations on page load
window.addEventListener("DOMContentLoded", () => {
  //Trigger initial animations
  setTimeout(() => {
    document.querySelectorAll(".animate-on-scroll").forEach((el, index) => {
      setTimeout(() => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("animated");
        }},index *100)

      });
    },500);
  });

//   animate section title on load 

document.querySelectorAll('h2').forEach((h2 , index)=>{
     setTimeout(() => {
      h2.style.opacity = '1';
      h2.style.transform = 'translateY(0)';
     },800 + (index*200));
     });