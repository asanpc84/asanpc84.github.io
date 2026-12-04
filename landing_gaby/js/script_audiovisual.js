/* =====================================
   SEPARADORES ANIMADOS
===================================== */

const dividers =
document.querySelectorAll(
    '.section-divider'
);

const dividerObserver =
new IntersectionObserver(

    (entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add(
                    'visible'
                );

            }else{

                entry.target.classList.remove(
                    'visible'
                );
            }

        });

    },

    {
        threshold:0.5
    }

);

dividers.forEach(divider=>{

    dividerObserver.observe(
        divider
    );

});

/* =====================================
   MODAL DE GALERÍA
===================================== */

const galleryItems =
document.querySelectorAll(
    '.video-thumb'
);

const modal_video =
document.getElementById(
    'videoModal'
);

const modalImage_video =
document.getElementById(
    'modalImage-video'
);

const closeModal_video =
document.getElementById(
    'closeModal-video'
);

galleryItems.forEach(item=>{

    item.addEventListener(
        'click',
        ()=>{

            const image =
            item.querySelector('img');

            modalImage_video.src =
            image.src;

            modal_video.classList.add(
                'active'
            );

            document.body.style.overflow =
            'hidden';

        }
    );

});

function closeGalleryModal(){

    modal_video.classList.remove(
        'active'
    );

    document.body.style.overflow =
    '';

}

closeModal_video.addEventListener(
    'click',
    closeGalleryModal
);

modal_video.addEventListener(
    'click',
    (e)=>{

        if(
            e.target === modal_video
        ){

            closeGalleryModal();

        }

    }
);

document.addEventListener(
    'keydown',
    (e)=>{

        if(
            e.key === 'Escape'
        ){

            closeGalleryModal();

        }

    }
);

/* =====================================
   CARRUSEL CASOS DE ÉXITO
===================================== */

const carouselTrack =
document.querySelector(
    '.carousel-track'
);

const pages =
document.querySelectorAll(
    '.carousel-page'
);

const prevBtn =
document.getElementById(
    'prevCase'
);

const nextBtn =
document.getElementById(
    'nextCase'
);

let currentPage = 0;

function updateCarousel(){
    /*
    carouselTrack.style.transform =

        `translateX(-${currentPage * 100}%)`;
    */

    for(let a=0; 0<pages.length;a++){
        
    pages[a].style.transform =

        `translateX(-${currentPage * 100}%)`;
    }
}

nextBtn.addEventListener(
    'click',
    ()=>{

        currentPage++;

        if(
            currentPage >= pages.length
        ){

            currentPage = 0;
        }

        updateCarousel();

    }
);

prevBtn.addEventListener(
    'click',
    ()=>{

        currentPage--;

        if(
            currentPage < 0
        ){

            currentPage =
            pages.length - 1;

        }

        updateCarousel();

    }
);

/* =====================================
   PROCESO REVEAL
===================================== */

const processCards =
document.querySelectorAll(
    '.process-card'
);

function revealCard(card){

    card.classList.add(
        'revealed'
    );

}

processCards.forEach(card=>{

    card.addEventListener(
        'mouseenter',
        ()=>{

            revealCard(card);

        }
    );

    card.addEventListener(
        'click',
        ()=>{

            revealCard(card);

        }
    );

    card.addEventListener(
        'touchstart',
        ()=>{

            revealCard(card);

        },
        {
            passive:true
        }
    );

});


/* =====================================
   OBSERVER DE SECCIÓN PROCESO
===================================== */

const processSection =
document.querySelector(
    '.process'
);

const processObserver =
new IntersectionObserver(

    entries=>{

        entries.forEach(entry=>{

            if(
                entry.isIntersecting
            ){

                processCards[0]
                .classList.add(
                    'available'
                );

            }

        });

    },

    {
        threshold:0.2
    }

);

if(processSection){

    processObserver.observe(
        processSection
    );

}

/* =====================================
   ANIMACIÓN SUAVE DE APARICIÓN
===================================== */

const animatedElements =
document.querySelectorAll(

    '.service-card, .case-card, .video-thumb'

);

const genericObserver =
new IntersectionObserver(

    entries=>{

        entries.forEach(
            entry=>{

                if(
                    entry.isIntersecting
                ){

                    entry.target.classList.add(
                        'show'
                    );

                }

            }
        );

    },

    {
        threshold:0.15
    }

);

animatedElements.forEach(

    element=>{

        genericObserver.observe(
            element
        );

    }

);

/* =====================================
   MODAL PRELOAD
===================================== */

window.addEventListener(

    'load',

    ()=>{

        document.body.classList.add(
            'ready'
        );

    }

);