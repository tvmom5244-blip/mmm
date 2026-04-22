let menu = document.querySelector('#menu-btn');
let navbar = document.querySelector('.navbar');

// header and menu behavior
const header = document.querySelector('.header');

menu.onclick = () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
    // animate links when opening
    if (navbar.classList.contains('active')) {
        document.querySelectorAll('.navbar a').forEach((link, i) => {
            link.style.animation = `navLinkFade .35s ease forwards ${i / 12 + 0.05}s`;
        });
    } else {
        document.querySelectorAll('.navbar a').forEach(link => {
            link.style.animation = '';
        });
    }
};

window.onscroll = () => {
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
    // add scrolled class to header when user scrolls down
    if (window.scrollY > 30) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
};

document.querySelectorAll('.image-slider img').forEach(images => {
    images.onclick = () => {
        var src = images.getAttribute('src');
        document.querySelector('.main-home-image').src = src;
    };
});

var swiper = new Swiper(".review-slider", {
    spaceBetween: 20,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    loop: true,
    grabCursor: true,
    autoplay: {
        delay: 7500,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        }
    },
});