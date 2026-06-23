document.addEventListener('DOMContentLoaded', () => {
    const payNowBtn = document.getElementById('pay-now-btn');
    const cardFields = document.getElementById('card-fields');
    const bankFields = document.getElementById('bank-fields');
    const paymentRadios = document.querySelectorAll('input[name="pay"]');
    const cardNumberInput = document.getElementById('card-number');
    const bankNameInput = document.getElementById('bank-account-name');
    const bankNumberInput = document.getElementById('bank-account-number');

    const isCardValid = () => {
        return cardNumberInput && cardNumberInput.value.trim().length > 0;
    };

    const isBankValid = () => {
        return bankNameInput && bankNameInput.value.trim().length > 0 && bankNumberInput && bankNumberInput.value.trim().length > 0;
    };

    const updatePayButtonState = () => {
        const selected = document.querySelector('input[name="pay"]:checked');
        let valid = false;

        if (selected) {
            if (selected.value === 'card') {
                valid = isCardValid();
            } else if (selected.value === 'bank') {
                valid = isBankValid();
            }
        }

        if (payNowBtn) {
            payNowBtn.disabled = !valid;
            payNowBtn.classList.toggle('disabled', !valid);
        }
    };

    const updatePaymentFields = () => {
        const selected = document.querySelector('input[name="pay"]:checked');

        if (selected && selected.value === 'card') {
            cardFields.style.display = 'block';
            bankFields.style.display = 'none';
        } else if (selected && selected.value === 'bank') {
            cardFields.style.display = 'none';
            bankFields.style.display = 'block';
        } else {
            cardFields.style.display = 'none';
            bankFields.style.display = 'none';
        }

        updatePayButtonState();
    };

    paymentRadios.forEach(radio => {
        radio.addEventListener('change', updatePaymentFields);
    });

    [cardNumberInput, bankNameInput, bankNumberInput].forEach(input => {
        if (input) {
            input.addEventListener('input', updatePayButtonState);
        }
    });

    updatePaymentFields();

    if (payNowBtn) {
        payNowBtn.addEventListener('click', (event) => {
            const selected = document.querySelector('input[name="pay"]:checked');
            if (!selected) {
                event.preventDefault();
                return;
            }
            if ((selected.value === 'card' && !isCardValid()) || (selected.value === 'bank' && !isBankValid())) {
                event.preventDefault();
                return;
            }
            window.location.href = 'order-confirmation.html';
        });
    }
});
