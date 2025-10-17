/*=============== EMAIL JS ===============*/
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
  e.preventDefault()

  // serviceID - templateID - #form - publicKey
  emailjs.sendForm('service_exed9u4', 'template_5igk08r', '#contact-form', 'YIMbAKVtuwoz9l4Fs')
  .then(() => {
    // Show sent message
    contactMessage.textContent = 'Mensaje enviado exitosamente ✅'
    
    // Remove message after five seconds
    setTimeout(() => {
      contactMessage.textContent = ''
    }, 6000);

    // Clear input fields
    contactForm.reset()
  }, () => {
    // Show error message
    contactMessage.textContent = 'Mensaje no enviado (error de servicio) ❌'
  })
}

contactForm.addEventListener('submit', sendEmail)

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
  const scrollUp = document.getElementById("scroll-up");
  // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
  this.scrollY >= 350
    ? scrollUp.classList.add("show-scroll")
    : scrollUp.classList.remove("show-scroll");
};
window.addEventListener("scroll", scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll("section[id]");

const scrollActive = () => {
  const scrollDown = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 150,
      sectionId = current.getAttribute("id"),
      sectionsClass = document.querySelector(
        ".nav_list a[href*=" + sectionId + "]"
      );

    if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
      sectionsClass.classList.add("active-link");
    } else {
      sectionsClass.classList.remove("active-link");
    }
  });
};
window.addEventListener("scroll", scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2500,
  delay: 400,
  // reset: true // Animations repeat
})

sr.reveal(`.nav, .home_container, .contact_form`)
sr.reveal(`.nav, .home_location`, { origin: 'bottom' })
sr.reveal(`.home_subtitle, .hero_image`, { origin: 'right' })
sr.reveal(`.home_title, .hero_data`, { origin: 'left' })
sr.reveal(`.info`, { origin: 'left', delay: 800 })
sr.reveal(`.skills`, { origin: 'left', delay: 1000 })
sr.reveal(`.projects_card, .services_card, .about_card, .packages_card`, { interval: 100 })

/*=============== SWIPERJS CUSTOMERS ===============*/
const swiper = new Swiper('.customers_swiper', {
  autoplay: {
    delay: 2000,
  },
  loop: true,
  spaceBetween: 30,
  slidesPerView: 3,
  breakpoints: {
    568: {
      slidesPerView: 4,
    },
    768: {
      slidesPerView: 5,
    },
    1024: {
      slidesPerView: 6,
    },
    1500: {
      slidesPerView: 7,
    },
  },
});