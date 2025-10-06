'use strict';


// BURGER
const burger = document.querySelector('.header__burger');
const menu = document.querySelector('.header__menu');

burger.addEventListener('click', () => {
    
    burger.classList.toggle('active');
    menu.classList.toggle('active');

    document.body.classList.toggle('lock'); 
});


// GALLERY 
document.addEventListener('DOMContentLoaded', function() {
    
    const fancyboxOptions = {
        transition: 'none', 
        showClass: false,
        hideClass: false,
        
        on: {
            destroy: () => {
                const galleryItems = document.querySelectorAll('.gallery-grid a');
                galleryItems.forEach(item => {
                    item.removeAttribute('style');
                });
                
                const buttonContainer = document.querySelector('.btn.gallery_btn');
                if (buttonContainer) {
                    buttonContainer.removeAttribute('style');
                }
            }
        }
    };
    
    Fancybox.bind('[data-fancybox="gallery-hidden"]', fancyboxOptions);
    
    const seeMoreButton = document.getElementById('see-more-btn');
    
    if (seeMoreButton) {
        seeMoreButton.addEventListener('click', function(event) {
            event.preventDefault(); 
            
            const galleryElements = document.querySelectorAll('[data-fancybox="gallery-hidden"]');

            if (galleryElements.length > 0) {
                Fancybox.show(
                    galleryElements,
                    fancyboxOptions 
                );
            }
        });
    }
});


// MAP

var map = L.map('map').setView([51.505, -0.09], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

var marker = L.marker([51.5, -0.09]).addTo(map);

