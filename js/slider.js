$(document).ready(function(){
  $('.slider').slick({
    arrows: false,
    dots: true,

    autoplay: true,
    autoplaySpeed: 4500,
    speed: 1500,
    infinite: true,
     fade: true,

     responsive: [
            {
                breakpoint: 998,
                settings: {
                    dots: false,
                    arrows: true,
                    slidesToShow: 1,
                }
            },
            {breakpoint: 768,
                settings: {
                    dots: false,
                    arrows: false,
                    autoplaySpeed: 3000,
                    speed: 800,
                }  
            },
        ]

  });
});


document.addEventListener('DOMContentLoaded', function() {
    const swiper = new Swiper('.mySwiper', {
        loop: true, 
        
        slidesPerView: 2, 
        spaceBetween: 20, 
        slidesPerGroup: 1, 
        
        autoplay: {
            delay: 4000, 
            disableOnInteraction: false, 
        },
        
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        breakpoints: {
            769: {
                slidesPerView: 3,
                spaceBetween: 30,
            }
        }
    });
});