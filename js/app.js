$(function() {
    initMobileMenu();

    // Плавная прокрутка наверх
    $('#scrollUpArrow').on('click', function() {
        $('html, body').animate({ scrollTop: 0 }, 600);
    });

    // Модальное окно подписки
    $('#subscribePopupButton').on('click', function() {
        $('#overlay, #popupWindow').addClass('visible');
    });

    function closeModal() {
        $('#overlay, #popupWindow').removeClass('visible');
    }

    $('#closeButton').on('click', closeModal);

    $('#overlay').on('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });
    
    var $popupForm = $('.order_form');
    var $emailInput = $popupForm.find('input[name="email"]');
    var $errorMessage = $popupForm.find('.error-message'); // предполагаемое имя — уточните, если другое

    // Валидация при отправке формы
    $popupForm.on('submit', function(event) {
        var email = $emailInput.val().trim();

        if (email === '') {
            event.preventDefault(); // отменяем отправку
            $emailInput.addClass('error');
            $errorMessage.show(); // показываем ошибку
        }
    });

    // Убираем ошибку при фокусе на поле
    $emailInput.on('focus', function() {
        $(this).removeClass('error');
        $errorMessage.hide();
});
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 400;
    if ($('html').scrollTop() > $(window).height() - TOP_OFFSET) {
        $('#scrollUpArrow').addClass('visible');
    } else {
        $('#scrollUpArrow').removeClass('visible');
    }
}

function initMobileMenu() {
    $('#menuButton').on('click', function() {
        $('#menuButton').toggleClass('active');
        $('#menuContainer').toggleClass('active');
    });
}