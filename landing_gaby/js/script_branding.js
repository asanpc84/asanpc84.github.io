/* ==========================
   REVEAL ON SCROLL
========================== */

const animatedElements_brand =
document.querySelectorAll(

`
.hero-text,
.hero-image-brand,
.service-card-brand,
.section-title,
.final-message
`

);

const revealObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add(
                "visible"
            );

        }

    });

},
{
    threshold:.15
});

animatedElements_brand.forEach(element=>{

    element.classList.add(
        "fade-up"
    );

    revealObserver.observe(
        element
    );

});

/* ==========================
   CONCEPT CLOUD
========================== */

const cloudWords =
document.querySelectorAll(
    ".cloud-word"
);

const cloudDescription =
document.querySelector(
    ".cloud-description"
);

function activateCloudItem(element){

    cloudWords.forEach(word=>{

        word.classList.remove(
            "active"
        );

    });

    element.classList.add(
        "active"
    );

    cloudDescription.textContent =
    element.dataset.text;

    cloudDescription.classList.add(
        "visible"
    );

}

function deactivateCloudItem(element){

    element.classList.remove(
        "active"
    );

    cloudDescription.classList.remove(
        "visible"
    );

    setTimeout(()=>{

        if(
            !document.querySelector(
                ".cloud-word.active"
            )
        ){

            cloudDescription.textContent =
            "Explorá cada concepto.";

        }

    },300);

}

cloudWords.forEach(word=>{

    /* Desktop */

    word.addEventListener(
        "mouseenter",
        ()=>{

            activateCloudItem(
                word
            );

        }
    );

    word.addEventListener(
        "mouseleave",
        ()=>{

            deactivateCloudItem(
                word
            );

        }
    );

    /* Mobile */

    word.addEventListener(
        "touchstart",
        ()=>{

            activateCloudItem(
                word
            );

        },
        {
            passive:true
        }
    );

    word.addEventListener(
        "touchend",
        ()=>{

            setTimeout(()=>{

                deactivateCloudItem(
                    word
                );

            },1200);

        },
        {
            passive:true
        }
    );

    /* Click */

    word.addEventListener(
        "click",
        ()=>{

            activateCloudItem(
                word
            );

        }
    );

});

/* ==========================
   ICONOS SERVICIOS
========================== */

const serviceCards =
document.querySelectorAll(
    ".service-card-brand"
);

serviceCards.forEach(card_brand=>{

    const icon =
    card_brand.querySelector(
        ".card-icon"
    );

    /* asignar animación única */

    if(card_brand.classList.contains("branding")){

        icon.classList.add(
            "branding"
        );
    }

    if(card_brand.classList.contains("colors")){

        icon.classList.add(
            "colors"
        );
    }

    if(card_brand.classList.contains("logo-brand")){

        icon.classList.add(
            "logo-brand"
        );
    }

    if(card_brand.classList.contains("social")){

        icon.classList.add(
            "social"
        );
    }

    function activateIcon(){

        if(
            icon.classList.contains(
                "activated"
            )
        ){
            return;
        }

        icon.classList.add(
            "activated"
        );

    }

    card_brand.addEventListener(
        "mouseenter",
        activateIcon
    );

    card_brand.addEventListener(
        "click",
        activateIcon
    );

    card_brand.addEventListener(
        "touchstart",
        activateIcon,
        {
            passive:true
        }
    );

});

/* ==========================
   MARQUEE PAUSE
========================== */

const marquee =
document.querySelector(
    ".marquee-track"
);

if(marquee){

    marquee.addEventListener(
        "mouseenter",
        ()=>{

            marquee.style
            .animationPlayState =
            "paused";

        }
    );

    marquee.addEventListener(
        "mouseleave",
        ()=>{

            marquee.style
            .animationPlayState =
            "running";

        }
    );

}

/* ==========================
   HERO IMAGE PARALLAX
========================== */

const heroImage =
document.querySelector(
    ".hero-image-brand img"
);

window.addEventListener(
    "scroll",
    ()=>{

        if(!heroImage){
            return;
        }

        const value =
        window.scrollY * .04;

        heroImage.style.transform =

        `translateY(${value}px)`;

    }
);

/* ==========================
   FLOATING WORDS
========================== */

const statementWords =
document.querySelectorAll(

`
.identity,
.recognition,
.positioning
`

);

statementWords.forEach(

(word,index)=>{

    word.style.animationDelay =
    `${index * .5}s`;

}

);

/* ==========================
   MOBILE CLOUD RESET
========================== */

document.addEventListener(
    "click",
    e=>{

        const target =
        e.target.closest(
            ".cloud-word"
        );

        if(target){
            return;
        }

        cloudWords.forEach(word=>{

            word.classList.remove(
                "active"
            );

        });

        cloudDescription.classList.remove(
            "visible"
        );

        cloudDescription.textContent =
        "Explorá cada concepto.";

    }
);

/* ==========================
   PAGE READY
========================== */

window.addEventListener(

    "load",

    ()=>{

        document.body.classList.add(
            "ready"
        );

    }

);