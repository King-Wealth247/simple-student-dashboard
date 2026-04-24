$(function() {
    $('.page').css({
        opacity: 0,
        position: 'relative',
        left: '-40px'
    }).animate({
        opacity: 1,
        left: '0'
    }, 700);

    $('.page').children().css({
        opacity: 0,
        position: 'relative',
        left: '-40px'
    }).each(function(index) {
        $(this).delay(120 * index).animate({
            opacity: 1,
            left: '0'
        }, 700);
    });

    const currentPage = location.pathname.split('/').pop().toLowerCase();
    $('.menu-tab').each(function() {
        const href = $(this).attr('href').toLowerCase();
        if (href === currentPage) {
            $(this).addClass('active');
        }
    });
});
