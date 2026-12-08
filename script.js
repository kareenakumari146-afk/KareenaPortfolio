
document.addEventListener("DOMContentLoaded", function () {

    // Select website sections
    const sections = document.querySelectorAll(
        ".hero, .section"
    );

    // Add animation class
    sections.forEach(function (section) {
        section.classList.add("reveal");
    });

    // Create scroll observer
    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    // Observe all sections
    sections.forEach(function (section) {
        observer.observe(section);
    });

});
