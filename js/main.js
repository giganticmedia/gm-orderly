gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", function () {

    // LENIS --------------------------------
    // Run only when NOT in Webflow Editor or Designer
    const isEditor   = typeof window.WebflowEditor !== 'undefined';
    const isDesigner = !!window.__wf_design;

    if (isEditor || isDesigner) {
        // Do nothing – native scroll for Editor/Designer
        return;
    }

    // --- your original code below ---

    // disable browser scroll restoration default
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    window.lenis = new Lenis();

    // force scroll to top
    function forceScrollToTop() {
        lenis.scrollTo(0, { immediate: true });

        // update ScrollTrigger after scroll position change
        if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
        }
    }

    // force to top on page load
    forceScrollToTop();

    // synchronize lenis scrolling with scrollTrigger
    if (window.ScrollTrigger) {
        lenis.on('scroll', ScrollTrigger.update);
    }

    // add lenis's requestAnimationFrame (raf) method to GSAP's ticker
    if (window.gsap && gsap.ticker) {
        gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
        });
    } else {
        // fallback if gsap ticker isn't available
        function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }

    // disable lag smoothing in GSAP to prevent any delay in scroll animations
    gsap.ticker.lagSmoothing(0);

    // force scroll to top on page load and refresh events
    window.addEventListener('load', forceScrollToTop);
    window.addEventListener('beforeunload', forceScrollToTop);
    window.addEventListener('pageshow', forceScrollToTop); // For back/forward navigation



    //---------------------------------------

    // PRELOADER
    const preloader = document.querySelector(".preloader");
    if (preloader) {
        gsap.to(preloader, {
            delay: .5,
            opacity: 0,
            duration: .5,
            ease: 'power2.out',
            onComplete: () => {
                preloader.remove();
            }
        });
    }

    // HOMEPAGE SVG  LINE REVEAL
    const homepageSvg = document.querySelector(".homepage_svg_line svg");
    // if (homepageSvg) {
    //     gsap.set(homepageSvg, {
    //         svgOrigin: "50 0"
    //     });

    //     const lines = homepageSvg.querySelectorAll("path");
    //     lines.forEach(line => {
    //         const length = line.getTotalLength();
    //         line.style.strokeDasharray = length;
    //         line.style.strokeDashoffset = -length;
    //     });

    //     const hexTextRows = document.querySelectorAll('.hex_text_row');
    //     if (hexTextRows.length > 0) {
    //         hexTextRows.forEach((hexRow) => {
    //             gsap.from(hexRow, {
    //                 opacity: 0,
    //                 duration: .5,
    //                 ease: 'power2.out',
    //                 scrollTrigger: {
    //                     trigger: hexRow,
    //                     start: 'top 70%',
    //                     // toggleActions: 'play resume resume reverse'
    //                 }
    //             });
    //         });
    //     }


    //     gsap.timeline({
    //         scrollTrigger: {
    //             trigger: '.home_section_wrapper',
    //             start: 'top 75%',
    //             end: 'bottom bottom+=30%',
    //             scrub: true
    //         }
    //     })
    //         .to(homepageSvg.querySelectorAll("path"), {
    //             strokeDashoffset: 0,
    //             ease: "power1.inOut"
    //         });

    //     gsap.timeline({
    //         scrollTrigger: {
    //             trigger: '.dashboard_container',
    //             start: 'top 57%',
    //             scrub: false
    //         }
    //     })
    //         .from(".dashboard_container_inner", {
    //             opacity: 0,
    //             delay: 2,
    //             duration: 1,
    //             ease: 'power1.out',
    //         });
    // }



    // SCROLL COL - in PALTFORM Page
    const scrollRow = document.querySelector(".scroll_row");

    if (scrollRow && window.innerWidth >= 991) {

        // gsap.timeline({
        //     scrollTrigger: {
        //         trigger: '.fixed_row_scroll_section',
        //         start: 'top top',
        //         end: '+=225%',
        //         pin: true,
        //         scrub: true,
        //     }
        // })
        //     .fromTo('.scroll_col_left_cell', {
        //         opacity: .3
        //     }, {
        //         opacity: 1,
        //         duration: .25,
        //         stagger: 1.28,
        //         ease: 'power2.out',
        //     }, "<")
        //     .to('.scroll_col_dashboard_img', {
        //         opacity: 1,
        //         duration: .25,
        //         stagger: 1.28,
        //         ease: 'power2.out',
        //     }, "<")
        //     .to('.scroll_col_left', {
        //         yPercent: -270,
        //         delay: .28,
        //         duration: 12.5,
        //     }, "<")
        //     .to('.scroll_col_left_cell:not(:last-child)', {
        //         delay: 1,
        //         opacity: .3,
        //         duration: .25,
        //         stagger: 1.28,
        //         ease: 'power2.out',
        //     }, "<")
        //     .to('.scroll_col_dashboard_img:not(:last-child)', {
        //         opacity: 0,
        //         duration: .25,
        //         stagger: 1.28,
        //         ease: 'power2.out',
        //     }, "<");


        const colCells = document.querySelectorAll('.scroll_col_left_cell');

        colCells.forEach((cell, index) => {

            let cellImg = document.querySelectorAll('.scroll_col_dashboard_img_wrapper')[index];
            console.log(colCells.length, colCells.length - 1);
            gsap.timeline({
                scrollTrigger: {
                    trigger: cell,
                    start: 'top 28%',
                    end: '+=32%',
                    // end: ()=> {
                    //     let endPoint = "top+= " + (document.querySelector('.scroll_col_left').offsetHeight) / colCells.length + "px top";
                    //     return endPoint
                    // },
                    scrub: false,
                    // markers: true,
                    toggleActions: "play reverse play reverse",
                    onEnter: () => {
                        // first cell in list must always be visible on enter
                        if (index <= 0) {
                            cell.classList.add('active');
                            cellImg.classList.add('active');
                        }

                        // last cell in list must always be visible on enter
                        if (index >= (colCells.length - 1)) {
                            cell.classList.add('active');
                            cellImg.classList.add('active');
                        }
                    },
                    onLeaveBack: () => {
                        // handle first cell visibility on leave to cell #2
                        if (index <= 0) {
                            cell.classList.add('active');
                            cellImg.classList.add('active');
                        }

                        // handle last cell visibility on leave to cell above it
                        if (index >= (colCells.length - 1)) {
                            cell.classList.remove('active');
                            cellImg.classList.remove('active');
                        }

                    },
                    onLeave: () => {
                        // handle first cell visibility on leave to cell #2
                        if (index <= 0) {
                            cell.classList.remove('active');
                            cellImg.classList.remove('active');
                        }

                        // last cell in list must always be visible on leave
                        if (index >= (colCells.length - 1)) {
                            cell.classList.add('active');
                            cellImg.classList.add('active');
                        }
                    },
                }
            }).fromTo(cell, {
                opacity: .3
            }, {
                opacity: 1,
                duration: .15,
                // stagger: 1.18,
                ease: 'power2.out',
            })
                .fromTo(cellImg, {
                    opacity: 0,
                }, {
                    opacity: 1,
                    duration: .15,
                    // stagger: 1.18,
                    ease: 'power2.out',
                }, "<");
        });


        gsap.timeline({
            scrollTrigger: {
                trigger: '.fixed_row_scroll_section',
                start: 'top top',
                end: () => {
                    return `top+=${document.querySelector('.scroll_col_left div').offsetHeight}px`;
                },
                pin: true,
                scrub: true,
                // markers: true,
            }
        })
            .to('.scroll_col_left', {
                y: () => {
                    return -document.querySelector('.scroll_col_left div').offsetHeight * .92;
                },
                delay: .4,
                duration: 14.5,
                ease: "none"
            });


    }

    // SCROLL COL LONG - in PLATFORM Page
    const stickySection = document.querySelector(".sticky_row_section_wrapper");

    if (stickySection && window.innerWidth > 991) {

        // 3-section wrapper pin
        gsap.timeline({
            scrollTrigger: {
                trigger: stickySection,
                start: 'top top',
                end: 'bottom bottom',
                // pin: '.sticky_row_text_container',
                pin: '.sticky_row_section.top .sticky_row_text_container, .sticky_row_section.middle .sticky_row_text_container',
                scrub: true,
            }
        });


        const stickyRowSectionContentList = document.querySelectorAll('.sticky_row_text_content');

        function removeActiveState(list) {
            list.forEach((el) => {
                el.classList.remove('active');
            });
        }

        // text block 1 fade-out
        gsap.to('.sticky_row_text_content.top', {
            scrollTrigger: {
                trigger: '.sticky_row_section.top',
                start: 'top top',
                end: 'bottom 36%',
                // pin: '.sticky_row_section.top .sticky_row_text_container',
                toggleActions: "none play reverse none",
            },
            opacity: 0,
            duration: .15,
            yPercent: 10
        });


        // text block 2 fade-in/out
        gsap.from('.sticky_row_text_content.center', {
            scrollTrigger: {
                trigger: '.sticky_row_section.center',
                start: 'top-=35% top',
                end: 'bottom 46%',
                // markers: {
                //     startColor: 'orange',
                //     endColor: 'blue'
                // },
                toggleActions: "play reverse play reverse",
                onEnter: () => {
                    stickySection.classList.remove('background-color-primary');
                    stickySection.classList.add('background-color-secondary');

                    removeActiveState(stickyRowSectionContentList);
                    stickyRowSectionContentList[1].classList.add('active');
                },
                onLeave: () => {
                    stickySection.classList.add('background-color-primary');
                    stickySection.classList.remove('background-color-secondary');

                    removeActiveState(stickyRowSectionContentList);
                    stickyRowSectionContentList[2].classList.add('active');
                },
                onEnterBack: () => {
                    stickySection.classList.remove('background-color-primary');
                    stickySection.classList.add('background-color-secondary');

                    removeActiveState(stickyRowSectionContentList);
                    stickyRowSectionContentList[1].classList.add('active');
                },
                onLeaveBack: () => {
                    stickySection.classList.add('background-color-primary');
                    stickySection.classList.remove('background-color-secondary');

                    removeActiveState(stickyRowSectionContentList);
                    stickyRowSectionContentList[0].classList.add('active');
                },
            },
            opacity: 0,
            duration: .1,
            yPercent: 10
        });

        // text block 3 fade-in
        gsap.from('.sticky_row_text_content.bottom', {
            scrollTrigger: {
                trigger: '.sticky_row_section.bottom',
                start: 'top-=45% top',
                toggleActions: "play none none reverse",
            },
            delay: .1,
            opacity: 0,
            duration: .15,
            yPercent: 10
        });
    }

    // Set dynamic date in Footer Components
    const yearSpan = document.querySelector('span.year-span');
    if (yearSpan) {
        const currentYear = new Date().getFullYear();
        yearSpan.textContent = currentYear;
    }

});