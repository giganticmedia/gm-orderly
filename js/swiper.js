document.addEventListener("DOMContentLoaded", function () {

    // Homepage - Lottie Swiper
    const lottieSwiper = new Swiper('.dashboard_swiper', {
        slidesPerView: 1,
        centeredSlides: true,
        loop: true,
        speed: 500,
        effect: 'fade',
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        fadeEffect: {
            crossFade: true,  // Optional, smooth transition between slides
        },
    });

    lottieSwiper.autoplay.stop();


    // Homepage Lottie Animation
    const lottieContainer = document.getElementById("myLottie");

    // Loading Lottie

    function LottieScrollTrigger(vars) {
        let playhead = { frame: vars.startFrameOffset || 0 },
            target = gsap.utils.toArray(vars.target)[0],
            speeds = { slow: "+=2000", medium: "+=1000", fast: "+=450" },
            st = {
                trigger: target,
                pin: false,
                start: "top 80%",
                end: speeds[vars.speed] || "+=1000",
                scrub: 1
            },
            ctx = gsap.context && gsap.context(),
            animation = lottie.loadAnimation({
                container: lottieContainer,
                renderer: vars.renderer || "svg",
                loop: false,
                autoplay: false,
                path: vars.path,
                rendererSettings: vars.rendererSettings || {
                    preserveAspectRatio: "xMidYMid slice"
                }
            }),
            frameAnimation;
        for (let p in vars) {
            // let users override the ScrollTrigger defaults
            st[p] = vars[p];
        }
        frameAnimation = vars.timeline || gsap.timeline({ scrollTrigger: st });
        if (vars.timeline && !vars.timeline.vars.scrollTrigger) {
            // if the user passed in a timeline that didn't have a ScrollTrigger attached, create one.
            st.animation = frameAnimation;
            ScrollTrigger.create(st);
        }
        animation.addEventListener("DOMLoaded", function () {
            let createTween = function () {
                animation.goToAndStop(playhead.frame, true);
                frameAnimation.to(playhead, {
                    frame: animation.totalFrames - 1 - (vars.endFrameOffset || 0),
                    ease: "none",
                    duration: frameAnimation.duration() || 1,
                    onUpdate: () => {
                        animation.goToAndStop(playhead.frame, true);
                    },
                    onComplete: () => {
                        gsap.to('.lottie-overlay', {
                            opacity: 0,
                            delay: .25,
                            duration: .25,
                            ease: 'power1.out',
                            onStart: () => {
                                console.log("SWIPER INIT", lottieSwiper.autoplay);
                                lottieSwiper.autoplay.start();
                            }
                        });
                    }
                }, vars.sequence ? ">" : 0);
                return () => animation.destroy && animation.destroy();
            };
            ctx && ctx.add ? ctx.add(createTween) : createTween();
            // in case there are any other ScrollTriggers on the page and the loading of this Lottie asset caused layout changes
            ScrollTrigger.sort();
            ScrollTrigger.refresh();
        });
        animation.frameAnimation = frameAnimation;
        return animation;
    }

    if (typeof lottie !== 'undefined' && document.getElementById("myLottie")) {
        LottieScrollTrigger({
            target: ".dashboard_container",
            path: "https://cdn.prod.website-files.com/683d867178bb6b282f3c03e7/68712d9999d1745c0b79bed6_b5dfdf4824feadf915ae7d95537ff82b_homepage_lottie2.json",
            speed: "fast",
            scrub: 1
        });
    }


    // Homepage - Testimonials Swiper
    const tesstimonialsSwiper = new Swiper('.testimonials_swiper', {
        // loop: true,
        slidesPerView: 1.35,
        spaceBetween: 14,
        breakpoints: {
            768: {
                spaceBetween: 34,
            },
            1920: {
                slidesPerView: 1.5,
            },
            2560: {
                slidesPerView: 1.85,
            }
        },
        centeredSlides: true,
        speed: 500,
        navigation: {
            nextEl: '.testimonials_swiper_container .swiper-button-next',
            prevEl: '.testimonials_swiper_container .swiper-button-prev'
        },
        pagination: {
            el: ".testimonials_pagination",
            clickable: true,
        },
    });



    // Homepage - Industry Swiper

const industrySwiperV2 = new Swiper('.industry_swiper_v2', {
    loop: false,
    slidesPerView: 1,
    spaceBetween: 32,
    centeredSlides: true,
    speed: 200,
    effect: "fade",
    navigation: {
        nextEl: '.industry_nav_container_v2 .swiper-button-next',
        prevEl: '.industry_nav_container_v2 .swiper-button-prev'
    },
});


    


const industrySwiper = new Swiper('.industry_swiper', {
    loop: false,
    slidesPerView: 1,
    spaceBetween: 32,
    centeredSlides: true,
    speed: 200,
    effect: "fade",
    navigation: {
        nextEl: '.industry_nav_container .swiper-button-next',
        prevEl: '.industry_nav_container .swiper-button-prev'
    },
});

const slides = document.querySelectorAll('.industry-slide');
if (slides.length >= 3) {
    const industryAnimation1 = lottie.loadAnimation({
        container: slides[0].querySelector('.industry_lottie_container'),
        renderer: 'svg',
        loop: false,
        autoplay: false,
        path: 'https://cdn.prod.website-files.com/683d867178bb6b282f3c03e7/68b70413beddaf4917bfb4d8_e0a5f1e7d4d2fcf0c008c4f116461a5f_home_section_4-1_250902.json'
    });

    const industryAnimation2 = lottie.loadAnimation({
        container: slides[1].querySelector('.industry_lottie_container'),
        renderer: 'svg',
        loop: false,
        autoplay: false,
        path: 'https://cdn.prod.website-files.com/683d867178bb6b282f3c03e7/68b70412b7fefcea2477cf07_home_section_4-2_250902.json'
    });

    const industryAnimation3 = lottie.loadAnimation({
        container: slides[2].querySelector('.industry_lottie_container'),
        renderer: 'svg',
        loop: false,
        autoplay: false,
        path: 'https://cdn.prod.website-files.com/683d867178bb6b282f3c03e7/68b70412b7fefcea2477cf02_home_section_4-3_250902.json'
    });

    let loadedCount = 0;
    const totalAnimations = 1;

    function onAnimationLoaded() {
        loadedCount++;
        if (loadedCount === totalAnimations) {
            // 🔍 OPTIONAL: Force stroke/fill on paths (in case they're missing/invisible)
            // const paths = document.querySelectorAll('.industry-slide .industry_lottie_container svg path');
            // paths.forEach(pathElem => {
            //     //pathElem.style.stroke = pathElem.style.stroke || '#ff0000'; // fallback to red
            //     pathElem.style.stroke = 'url(#__lottie_element_32)';
            //     //pathElem.style.strokeOpacity = '1';
            // });

            ScrollTrigger.create({
                trigger: '.industry_swiper',
                start: "top 60%",
                scrub: false,
                once: true,
                onEnter: () => {
                    try {
                        industryAnimation1.goToAndStop(10, true);
                        requestAnimationFrame(() => {
                            industryAnimation1.goToAndStop(0, true);
                            requestAnimationFrame(() => {
                                industryAnimation1.play();
                            });
                        });
                    } catch (error) {
                        console.log('Animation play error:', error);
                    }
                },
            });
            ScrollTrigger.refresh();
        }
    }

    industryAnimation1.addEventListener('DOMLoaded', onAnimationLoaded);
}

    // Homepage - Industry Swiper END




    // About - Team Swiper
    const teamSwiper = new Swiper('.team_swiper', {
        loop: false,
        slidesPerView: 1.1,
        spaceBetween: 30,
        // centeredSlides: true,
        breakpoints: {
            1024: {
                slidesPerView: 3.4,
                spaceBetween: 32,
            }
        },
        navigation: {
            nextEl: '.team_swiper_container .swiper-button-next',
            prevEl: '.team_swiper_container .swiper-button-prev'
        },
        pagination: {
            el: ".team_swiper_container .team_pagination",
            clickable: true,
        }
    });

    // Platform - Solution Swiper
    const solutionSwiper = new Swiper('.solution_swiper', {
        loop: false,
        slidesPerView: 1,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        spaceBetween: 24,
        breakpoints: {
            767: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            }
        },
        navigation: {
            nextEl: '.solution_swiper_container .swiper-button-next',
            prevEl: '.solution_swiper_container .swiper-button-prev'
        },
        pagination: {
            el: ".solution_pagination",
            clickable: true
        }
    });

    // Industry - Ordering Swiper
    const fixedRowScrollSection = document.querySelector('.fixed_row_scroll_section');
    const swiperOverlineNav = document.querySelector('.swiper_overline_nav_container_inner');
    let orderingSwiper;

    if (fixedRowScrollSection && window.innerWidth <= 991) {

        // Swiper in the Platform Page
        orderingSwiper = new Swiper('.ordering_swiper', {
            // loop: true,
            slidesPerView: 1,
            spaceBetween: 32,
            speed: 250,
            effect: "fade",
            // centeredSlides: true,
            navigation: {
                nextEl: '.ordering_swiper .swiper-button-next',
                prevEl: '.ordering_swiper .swiper-button-prev'
            },
            pagination: {
                el: ".ordering_pagination",
                clickable: true
            },
            on: {
                slideChange: function () {
                    // update tab selection on swipe
                    document.querySelector(`[data-target-index="${this.activeIndex}"]`).click();
                },
            }
        });
    } else if (!fixedRowScrollSection) {

        // Any other 'Ordering' Swiper
        orderingSwiper = new Swiper('.ordering_swiper', {
            // loop: true,
            slidesPerView: 1,
            spaceBetween: 32,
            centeredSlides: true,
            speed: 250,
            effect: "fade",
            navigation: {
                nextEl: '.ordering_swiper .swiper-button-next',
                prevEl: '.ordering_swiper .swiper-button-prev'
            },
            pagination: {
                el: ".ordering_pagination",
                clickable: true
            },
            on: {
                slideChange: function () {
                    // update tab selection on swipe
                    document.querySelector(`[data-target-index="${this.activeIndex}"]`).click();
                },
            }
        });
    }

    const swiperTabs = document.querySelectorAll('.swiper_overline_nav_tab');
    if (swiperTabs.length > 0) {

        swiperTabs.forEach((tab, i) => {

            console.log("index", i);
            tab.setAttribute('data-target-index', i);

            tab.addEventListener('click', function () {

                let index = tab.getAttribute('data-target-index');
                // slide to swiper-slide according to tab index
                orderingSwiper.slideTo(index);

                // update active tabs
                swiperTabs.forEach(t => {
                    t.classList.remove('active');
                });

                tab.classList.add('active');

                // update tabs scroll position in mobile
                tabToSlideUpdate(index);

            });
        });
    }

    function tabToSlideUpdate(index) {
        if ((window.innerWidth <= 767 && !fixedRowScrollSection) || (window.innerWidth <= 991 && fixedRowScrollSection)) {
            // // go to first tab
            // if (index == 0) {
            //     gsap.to('.swiper_overline_nav_container_inner', {
            //         xPercent: 0,
            //         duration: 1,
            //         ease: "power2.out"
            //     });
            // }

            // // go to second tab
            // if (index == 1) {
            //     gsap.to('.swiper_overline_nav_container_inner', {
            //         xPercent: -50,
            //         duration: 1,
            //         ease: "power2.out"
            //     });
            // }

            // // go to third tab
            // if (index == 2) {
            //     gsap.to('.swiper_overline_nav_container_inner', {
            //         xPercent: -77,
            //         duration: 1,
            //         ease: "power2.out"
            //     });
            // }

            // let scrollToX = -index * (swiperOverlineNav.offsetWidth/swiperTabs.length)*1.2;
            let scrollToX = swiperTabs[index].offsetLeft * .8 - 24.5;
            if (index <= 0) {
                scrollToX = 0;
            }

            gsap.to(swiperOverlineNav, {
                x: -scrollToX,
                duration: 1,
                ease: "power2.out"
            })

        }
    }

});






