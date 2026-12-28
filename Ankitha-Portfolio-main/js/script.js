/* =====================================
   ANKITHA B S - PORTFOLIO INTERACTIONS
===================================== */

$(document).ready(function () {

    // Welcome message in browser console
    console.log("Welcome to Ankitha B S's Portfolio!");

    // Smooth scrolling for internal section links
    $("a[href^='#']").on("click", function (event) {

        let target = $(this).attr("href");

        if (target.length > 1 && $(target).length) {

            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top
            }, 700);

        }

    });

    // Add a subtle hover effect to interest tags
    $(".interest-tags span").hover(

        function () {
            $(this).css({
                "transform": "translateY(-4px)",
                "transition": "0.3s ease"
            });
        },

        function () {
            $(this).css({
                "transform": "translateY(0)"
            });
        }

    );

    // Button click interaction
    $(".primary-btn").on("click", function () {
        console.log("Opening the About section.");
    });

    $(".secondary-btn").on("click", function () {
        console.log("Opening the Contact section.");
    });

});
