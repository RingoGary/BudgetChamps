function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let agreement = document.getElementById("agreement").checked;

    let valid = true;

    if (name.length < 5) {
        document.getElementById("error-name").innerHTML = "Name must be at least 5 characters";
        valid = false;
    } else {
        document.getElementById("error-name").innerHTML = "";
    }

    if (!email.endsWith("@gmail.com")) {
        document.getElementById("error-email").innerHTML = "Email must end with @gmail.com";
        valid = false;
    } else {
        document.getElementById("error-email").innerHTML = "";
    }

    if (!alphanumeric(password)) {
        document.getElementById("error-password").innerHTML = "Password must be alphanumeric";
        valid = false;
    } else {
        document.getElementById("error-password").innerHTML = "";
    }

    if (confirmPassword !== password) {
        document.getElementById("error-confirm-password").innerHTML = "Confirm password must be the same as the password";
        valid = false;
    } else {
        document.getElementById("error-confirm-password").innerHTML = "";
    }

    if (!agreement) {
        alert("You must agree to the Terms and Conditions");
        valid = false;
    }

    if (valid) {
        window.location.href = "homepage.html";
    }
}

function alphanumeric(pass) {
    let isAlpha = false;
    let isNumeric = false;
    for (let i = 0; i < pass.length; i++) {
        if (isNaN(pass[i])) {
            isAlpha = true;
        } else {
            isNumeric = true;
        }
    }

    return isAlpha && isNumeric;
}

function hapusKoma(angkaStr) {
    return Number(angkaStr.replace(/,/g, ""));
}

function tambahKoma(angka) {
    const angkaStr = angka.toString();
    const bagian = angkaStr.split(".");
    bagian[0] = bagian[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return bagian.join(".");
}

const savingEditTitleform = document.forms['form-edit-saving-title'];
const savingAddValueform = document.forms['form-add-saving-value'];
const savingSubValueform = document.forms['form-sub-saving-value'];
const savingValueElement = document.getElementById('saving-value');
const savingTitleElement = document.getElementById('saving-title');

document.querySelectorAll('.popup-trigger').forEach(function(trigger) {
    trigger.addEventListener('click', function() {
        const target = this.getAttribute('data-target');
        const popupElement = document.getElementById(target);
        popupElement.classList.add('active');
    });
});

Array.from(document.forms).forEach(function(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        this.parentElement.classList.remove('active');
    });
});

savingEditTitleform.addEventListener('submit', function(e) {
    const inputValue = this['input'].value;
    savingTitleElement.innerText = inputValue;
});

savingAddValueform.addEventListener('submit', function(e) {
    const inputValue = Number(this['input'].value);
    const currentValue = hapusKoma(savingValueElement.innerText);
    savingValueElement.innerText = tambahKoma(currentValue + inputValue);
});

savingSubValueform.addEventListener('submit', function(e) {
    const inputValue = Number(this['input'].value);
    const currentValue = hapusKoma(savingValueElement.innerText);

    if (inputValue > currentValue) {
        alert('Jumlah yang akan di-withdraw tidak boleh melebihi nilai tabungan.');
    } else {
        savingValueElement.innerText = tambahKoma(currentValue - inputValue);
    }
});

const backButtons = document.querySelectorAll('.btn-back');
const popups = document.querySelectorAll('.popup');

backButtons.forEach(button => {
    button.addEventListener('click', function () {
        this.closest('.popup').classList.remove('active');
    });
});

popups.forEach(popup => {
    popup.addEventListener('click', function (event) {
        if (event.target === this) {
            this.classList.remove('active');
        }
    });
});