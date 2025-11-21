document.addEventListener("DOMContentLoaded", function () {
    if (window.innerWidth <= 991 || document.documentElement.offsetWidth <= 991) {

        const allSlides = document.querySelectorAll('.swiper-slide');
        const lottieContainers = document.querySelectorAll('.lottie');
        const lottieInstances = [];
        const hasPlayed = [];
        let loadedCount = 0;

        // ✅ Temporarily show all slides to ensure Lottie can render SVGs
        allSlides.forEach(slide => {
            slide.dataset._originalDisplay = slide.style.display || '';
            slide.style.display = 'block';
        });

        // ✅ Load and pre-render all Lottie animations
        lottieContainers.forEach((container, index) => {
            const anim = lottie.loadAnimation({
                container,
                renderer: 'svg',
                loop: false,
                autoplay: false,
                path: container.dataset.src,
                rendererSettings: {
                    preserveAspectRatio: 'xMidYMid meet'
                }
            });

            lottieInstances.push(anim);
            hasPlayed[index] = false;

            anim.addEventListener('DOMLoaded', () => {
                loadedCount++;

                // ✅ Force render with small offset
                anim.goToAndStop(10, true); // renders internal <g> with transforms
                anim.goToAndStop(0, true);  // reset after forcing render

                if (loadedCount === lottieContainers.length) {
                    // ✅ NEW: Force all animations to "play briefly" so they render <g> properly
                    lottieInstances.forEach((anim) => {
                        anim.goToAndStop(10, true);
                        anim.goToAndStop(0, true);
                    });

                    // ✅ Now restore slide visibility
                    allSlides.forEach(slide => {
                        if (!slide.classList.contains('swiper-slide-active')) {
                            slide.style.display = slide.dataset._originalDisplay;
                        }
                    });

                    initSwiper();
                    setupEndListeners();

                    // 🧠 Your initial Lottie index (e.g., 0, 1, 2, 3)
                    playLottie(0);
                }
            });
        });

        // ✅ Init Swiper only after Lotties are rendered
        let swiper;
        function initSwiper() {
            swiper = new Swiper('.video-swiper', {
                slidesPerView: 1,
                loop: true,
                speed: 0,
                allowTouchMove: false,
                navigation: {
                    nextEl: '.hero_swiper_nav.swiper-button-next',
                    prevEl: '.hero_swiper_nav.swiper-button-prev',
                },
            });

            swiper.on('slideChangeTransitionEnd', () => {
                playLottie(swiper.realIndex);
            });
        }

        function setupEndListeners() {
            lottieInstances.forEach((anim, i) => {
                anim.addEventListener('complete', () => {
                    hasPlayed[i] = true;
                    const nextIndex = (i + 1) % lottieInstances.length;

                    if (nextIndex === 0) hasPlayed.fill(false); // reset at end


                    // swiper.slideToLoop(nextIndex);

                    // swiper.once('slideChangeTransitionEnd', () => {
                    //     playLottie(nextIndex);
                    // });

                    if (i === -1) {
                        console.log("Stopped autoplay after slide 2");
                        // Don't continue — you can inspect the 2nd slide here
                    } else {
                        swiper.slideToLoop(nextIndex);

                        swiper.once('slideChangeTransitionEnd', () => {
                            playLottie(nextIndex);
                        });
                    }

                });
            });
        }

        function playLottie(index) {
            lottieContainers.forEach((container, i) => {
                container.classList.remove('active');
                container.style.pointerEvents = 'none';
                if (lottieInstances[i]) lottieInstances[i].stop();
            });

            const container = lottieContainers[index];
            const anim = lottieInstances[index];

            container.classList.add('active');
            container.style.pointerEvents = 'auto';

            if (!hasPlayed[index]) {
                anim.goToAndPlay(0, true);
            } else {
                anim.goToAndStop(anim.totalFrames - 1, true);
            }
        }
    }
});










// window.addEventListener('load', () => {
//   const wrapper = document.querySelector('.industry_lottie_container');
//   const textArea = document.querySelector('.industry-slide .mobile_full_width');

//   const updateHeight = () => {
//     const svg = wrapper.querySelector('svg');
//     if (!svg) return;

//     const svgHeight = svg.getBoundingClientRect().height;
//     if (svgHeight > 0) {
//       textArea.style.height = `${svgHeight}px`;
//     }
//   };

//   // Watch for when the SVG is added to .lottie_animation_3
//   const observer = new MutationObserver(() => {
//     updateHeight();
//   });

//   observer.observe(wrapper, { childList: true, subtree: true });

//   // Also try once manually after a short delay (as fallback)
//   setTimeout(updateHeight, 1000);

//   // Optional: update on window resize
//   window.addEventListener('resize', updateHeight);
// });
