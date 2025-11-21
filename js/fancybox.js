document.addEventListener("DOMContentLoaded", function () {
    
    // FANCYBOX INIT
    const fancyboxEl = document.querySelector("[data-fancybox]");
    if (fancyboxEl) {
        console.log("found", fancyboxEl);
        console.log("INIT:",Fancybox);
        Fancybox.bind("[data-fancybox]", {
            on: {
                init: ()=> {
                    let fancyContainer = document.querySelector('.fancybox__container');
                    console.log(fancyContainer);
                }
            }
        });
    }

});