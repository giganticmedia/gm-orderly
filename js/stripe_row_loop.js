// ---------------------------------------------------------------
// NOTE: code commented for now - feature not needed
// ---------------------------------------------------------------


// document.addEventListener("DOMContentLoaded", function () {
    
//     //-----------------------------
//     // LOOP SLIDING ANIMATION
//     const wrappers = document.querySelectorAll('.stripe_row');
//     let duration = 30;

//     // set duration based on screen size (default value above)
//     if (window.innerWidth <= 991) {
//         duration = 45;
//     }


//     //-----------------------------
//     // STRIPE ROW LOOP (TEXT CAROUSEL)

//     // clone original wrapper i number of times and append it to container
//     wrappers.forEach((wrapper) => {

//         let wrapperInner = wrapper.querySelector('.stripe_row_inner');

//         for (let i = 0; i < 2; i++) {
//             let duplicate = wrapperInner.cloneNode(true);
//             wrapperInner.parentNode.insertBefore(duplicate, wrapperInner.nextSibling);
//         }


//         let wrapperWidth = wrapperInner.offsetWidth;
//         const wrapperList = gsap.utils.toArray(wrapper.querySelectorAll('.stripe_row_inner'));

//         // loop animation
//         let looper = gsap.fromTo(wrapperList, {
//             x: 0
//         }, {
//             repeat: -1,
//             x: () => {
//                 if (wrapper.classList.contains('inverted')) {
//                     return -wrapperWidth * (wrapperList.length - 2)
//                 } else {
//                     return wrapperWidth * (wrapperList.length - 2)
//                 }
//             },
//             duration: duration,
//             ease: 'none'
//         });
//     });

// });