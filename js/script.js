const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = Number(counter.getAttribute("data-target"));

            let current = 0;
            const speed = 30;

            const updateCounter = () => {

                const increment = target / 100;

                if (current < target) {

                    current += increment;

                    counter.innerText = Math.ceil(current);

                    setTimeout(updateCounter, speed);

                } else {

                    counter.innerText = target;

                }
            };

            updateCounter();

            observer.unobserve(counter);
        }

    });

}, {
    threshold: 0.5
});


counters.forEach(counter => {
    observer.observe(counter);
});

$(document).ready(function () {

    $('.logo-slider-box').slick({
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 1500,
        speed: 800,
        infinite: true,
        arrows: false,
        dots: false,

        responsive: [
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 4
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 2
                }
            }
        ]
    });

});