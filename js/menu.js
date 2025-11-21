document.addEventListener("DOMContentLoaded", function () {

    //-----------------------------
    // NAV MENU
    const trigger = document.querySelector('#menu-trigger');
    let menuNavBar = document.querySelector(".menu-navbar");
    const navLinks = document.querySelectorAll('.menu-link-container:not(.menu-nav-dropdown)');
    const body = document.querySelector('body');


    // mobile dropdown container position init
    gsap.set('.mobile-dropdown-menu', {
        css: {
            display: 'none'
        }
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            trigger.click();
        });
    });

    trigger.addEventListener("click", function (event) {
        event.stopPropagation();

        // Close menu
        if (menuNavBar.classList.contains("w--open")) {

            //lenis.start();

            body.classList.remove("lock-viewport");
            body.classList.remove("navbar-menu-open");

            gsap.timeline({ defaults: { overwrite: true } })
                .to('.mobile-dropdown-menu', {
                    opacity: 0,
                    duration: .4,
                    onComplete: () => {
                        setTimeout(() => {
                            menuNavBar.classList.remove("w--open");

                            gsap.set('.mobile-dropdown-menu', {
                                css: {
                                    display: 'none'
                                }
                            })
                        }, 150);
                    }
                });

            //menuNavBar.classList.remove("w--open");

        } else {
            // Open menu
            body.classList.add("navbar-menu-open");

            gsap.timeline({ defaults: { overwrite: true } })
                .fromTo('.mobile-dropdown-menu', {
                    opacity: 0
                }, {
                    opacity: 1,
                    duration: .6,
                    ease: 'power2.out',
                    onStart: () => {
                        menuNavBar.classList.add("w--open");
                        body.classList.add("lock-viewport");

                        gsap.set('.mobile-dropdown-menu', {
                            css: {
                                display: 'flex'
                            }
                        });

                        //lenis.stop();
                    }
                }).fromTo('.nav_menu_bg_color', {
                    opacity: 0
                }, {
                    delay: .3,
                    opacity: 1,
                    duration: .6,
                    ease: 'power3.out'
                }, "<")
                .fromTo('.menu-link-container, .mobile-dropdown-menu .button, .text-size-medium, .nav-menu-btn-container', {
                    opacity: 0,
                    yPercent: 10
                }, {
                    opacity: 1,
                    yPercent: 0,
                    stagger: .1,
                    duration: .5,
                    ease: 'power2.out'
                }, "<");

        }

    });
    

});