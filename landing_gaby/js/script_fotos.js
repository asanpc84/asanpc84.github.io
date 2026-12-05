

        /*****************************
                BOTONERA NAV
        ******************************/

        const botonera_nav = document.querySelectorAll('.nav-button');

        for (let i = 0; i < botonera_nav.length; i++) {

            botonera_nav[i].addEventListener('click', toggle_vista)

           /* botonera_nav[i].addEventListener('click', () => {

                const cont_visible = document.querySelectorAll('.contenido.cont-visible')[0]
                cont_visible.classList.remove('cont-visible')
                cont_visible.classList.add('cont-oculto')



                setTimeout(() => {
                    document.querySelectorAll('.contenido')[i].classList.add('cont-visible')
                }, 5000)
            })*/
            
                
            }

            function toggle_vista(){

                const cont_visible = document.querySelectorAll('.contenido.cont-visible')[0]
                cont_visible.classList.remove('cont-visible')
                cont_visible.classList.add('cont-oculto')

                document.querySelectorAll('.contenido')[parseInt(this.getAttribute('value'))].classList.add('cont-visible')
                document.querySelectorAll('.contenido')[parseInt(this.getAttribute('value'))].classList.remove('cont-oculto')

                window.scrollTo({ top: 0, behavior: "smooth"});
        }

        /*****************************
         GENERACION DE IMAGENES
        ******************************/

        const sections = document.querySelectorAll('.panel');

        const amounts = [6, 7, 8, 9];

        let imageCounter = 1;

        sections.forEach((section, index) => {

            for (let i = 0; i < amounts[index]; i++) {

                const card =
                    document.createElement('div');

                card.className =
                    'image-card';

                const img =
                    document.createElement('img');

                img.src =
                    `https://picsum.photos/600/400?random=${imageCounter++}`;

                const btn =
                    document.createElement('button');

                btn.className =
                    'image-action';

                btn.textContent =
                    'Ver imagen';

                card.appendChild(img);
                card.appendChild(btn);

                section.appendChild(card);
            }

        });

        /*****************************
         HEADER + FOOTER
        ******************************/

        const header =
            document.getElementById('header');

        const footer =
            document.getElementById('footer');

        window.addEventListener('scroll', () => {

            const mobile =
                window.innerWidth <= 768;

            const headerMax =
                mobile ? 30 : 40;

            const headerMin =
                mobile ? 15 : 10;

            const footerMax =
                mobile ? 30 : 40;

            const footerMin =
                mobile ? 15 : 10;

            /*********************************
             HEADER
            *********************************/

            const HEADER_SCROLL = 100;

            const headerScroll =
                Math.min(window.scrollY, HEADER_SCROLL);

            const headerProgress =
                headerScroll / HEADER_SCROLL;

            const headerSize =
                headerMax -
                (
                    (headerMax - headerMin)
                    * headerProgress
                );

            header.style.height =
                headerSize + 'vh';

            /*********************************
             FOOTER
            *********************************/

            const documentHeight =
                document.documentElement.scrollHeight;

            const viewportHeight =
                window.innerHeight;

            const scrollPosition =
                window.scrollY + viewportHeight;

            const footerAnimationStart =
                documentHeight - 100;

            let footerProgress = 0;

            if (scrollPosition >= footerAnimationStart) {

                footerProgress =
                    (
                        scrollPosition -
                        footerAnimationStart
                    ) / 100;

                footerProgress =
                    Math.min(
                        Math.max(footerProgress, 0),
                        1
                    );
            }

            const footerSize =
                footerMin +
                (
                    (footerMax - footerMin)
                    * footerProgress
                );

            footer.style.height =
                footerSize + 'vh';

        });



        /*****************************
         FOCO DE TARJETAS
        ******************************/

        let currentCard = null;

        document.addEventListener('click', (e) => {

            const actionButton =
                e.target.closest('.image-action');

            if (actionButton) {

                e.stopPropagation();

                const image =
                    actionButton.parentElement
                        .querySelector('img');

                openModalFoto(image.src);

                return;
            }

            const card =
                e.target.closest('.image-card');

            if (card) {

                if (currentCard &&
                    currentCard !== card) {

                    currentCard.classList.remove('focused');
                }

                card.classList.add('focused');

                currentCard = card;

                return;
            }

            if (currentCard) {

                currentCard.classList.remove('focused');
                currentCard = null;
            }

        });

        /*****************************
         MODAL
        ******************************/

        const modal_foto =
            document.getElementById('lightbox');

        const modalImage_foto =
            document.getElementById('modalImage-foto');

        const closeModal_foto =
            document.getElementById('closeModal-foto');

        function openModalFoto(src) {

            modalImage_foto.src = src;

            modal_foto.classList.add('active');
        }

        closeModal_foto.addEventListener('click', () => {

            modal_foto.classList.remove('active');
        });

        modal_foto.addEventListener('click', (e) => {

            if (e.target === modal_foto) {

                modal_foto.classList.remove('active');
            }

        });