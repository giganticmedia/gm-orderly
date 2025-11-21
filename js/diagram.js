document.addEventListener("DOMContentLoaded", () => {

    const diagramSection = document.querySelector('#section-diagram');

    if (diagramSection) {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#section-diagram",
                start: "top 50%", // adjust based on layout
                once: true
            }
        });

        // Animate labels
        tl.to(".diagram_label", {
            opacity: 1,
            stagger: 0.2,
            duration: 0.4,
            ease: "power2.out"
        });

        // Animate SVG paths
        const paths = document.querySelectorAll(".diagram_lines_wrapper path");
        paths.forEach((path, i) => {
            const length = path.getTotalLength();
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;

            tl.to(path, {
                strokeDashoffset: 0,
                duration: 0.4,
                ease: "power2.out"
            }, "-=0.3"); // overlap lines slightly with labels
        });



        const mediaQuery = window.matchMedia("(max-width: 479px)");

        if (!mediaQuery.matches) return; // Exit early on larger screens

        const baseWidth = 390; // SVG viewBox width
        const baseHeight = 230; // SVG viewBox height

        const diagram = document.querySelector(".diagram");

        const labels = [
            { class: "label-1", x: 60, y: 5 },
            { class: "label-2", x: -10, y: 60 },
            { class: "label-3", x: 30, y: 50, align: "right" },
            { class: "label-4", x: 10, y: 115, align: "right" },
            { class: "label-5", x: 25, y: 160 },
            { class: "label-6", x: 210, y: 200 },
        ];

        function positionLabels() {
            const containerWidth = diagram.offsetWidth;
            const containerHeight = diagram.offsetHeight;

            const xRatio = containerWidth / baseWidth;
            const yRatio = containerHeight / baseHeight;

            let maxBottom = 0;

            labels.forEach(label => {
                const el = document.querySelector("." + label.class);
                if (el) {
                    el.style.position = "absolute";
                    el.style.top = `${label.y * yRatio}px`;

                    if (label.align === "right") {
                        el.style.right = `${label.x * xRatio}px`;
                        el.style.left = "auto";
                    } else {
                        el.style.left = `${label.x * xRatio}px`;
                        el.style.right = "auto";
                    }

                    const top = label.y * yRatio;
                    const height = el.offsetHeight || 40;
                    const bottom = top + height;
                    if (bottom > maxBottom) maxBottom = bottom;
                }
            });

            // Set .diagram height
            diagram.style.height = `${maxBottom}px`;

            // Set SVG height
            const svg = diagram.querySelector(".diagram_lines_wrapper svg");
            if (svg) {
                svg.style.height = `${diagram.offsetHeight}px`;
            }
        }

        // Run initially
        positionLabels();

        // Re-run on resize if still under 480px
        window.addEventListener("resize", () => {
            if (window.innerWidth < 480) {
                positionLabels();
            }
        });
    }

});