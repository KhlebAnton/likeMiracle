document.addEventListener('DOMContentLoaded', function() {
    const radioInputs = document.querySelectorAll('input[name="donat"]');
    const customAmountInput = document.querySelector('.donations-input-num');
    const customAmountWrapper = document.querySelector('.donations-input-num__wrapper');
    const mobileHints = document.querySelectorAll('.radio-hint_mobile__text');

    // Функция для переключения активного таба
    function switchActiveTab(sumId) {
        mobileHints.forEach(hint => {
            hint.classList.remove('is-active');
            if (hint.getAttribute('data-sum') === sumId) {
                hint.classList.add('is-active');
            }
        });
    }

    // Обработчик для радио-кнопок
    radioInputs.forEach(radio => {
        radio.addEventListener('change', function() {
            // Если выбрана радио-кнопка, убираем filled с input и wrapper'а и очищаем его
            customAmountInput.classList.remove('is-filled');
            customAmountWrapper.classList.remove('is-filled');
            customAmountInput.value = '';
            
            // Переключаем активный таб
            switchActiveTab(this.id);
        });
    });

    // Обработчик для поля "Своя сумма"
    customAmountInput.addEventListener('input', function() {
        const value = this.value.trim();
        
        if (value && value > 0) {
            // Если есть значение, добавляем класс filled к input и wrapper'у
            this.classList.add('is-filled');
            customAmountWrapper.classList.add('is-filled');
            
            // Убираем checked со всех радио-кнопок
            radioInputs.forEach(radio => {
                radio.checked = false;
            });
            
            // Показываем таб для своей суммы
            switchActiveTab('input');
        } else {
            // Если поле пустое, убираем filled с input и wrapper'а
            this.classList.remove('is-filled');
            customAmountWrapper.classList.remove('is-filled');
            
            // Автоматически выбираем первую сумму
            const firstRadio = document.getElementById('sum1');
            if (firstRadio) {
                firstRadio.checked = true;
                switchActiveTab('sum1');
            }
        }
    });

    // Инициализация: показываем активный таб при загрузке
    const checkedRadio = document.querySelector('input[name="donat"]:checked');
    if (checkedRadio) {
        switchActiveTab(checkedRadio.id);
    } else {
        switchActiveTab('sum1');
    }
});

