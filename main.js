$(document).ready(function() {
    // Remove the smooth scrolling behavior for internal links
    $('.nav-link').off('click');

    // Add active class to current page's nav link
    var currentPage = window.location.pathname.split("/").pop();
    $('.nav-link').each(function() {
        var linkHref = $(this).attr('href');
        if (linkHref === currentPage) {
            $(this).addClass('active');
        }
    });

    // Smooth scroll for hash links within the same page
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.hash);
        if (target.length) {
            event.preventDefault();
            $('html, body').animate({
                scrollTop: target.offset().top
            }, 800);
        }
    });
    console.log('Navigation script loaded and ready.');
});