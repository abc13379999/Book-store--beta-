function validateForm() {
  
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const phoneNumber = document.getElementById('p-number').value.trim();
    const password = document.getElementById('password').value.trim();
    const rePassword = document.getElementById('re-pass').value.trim();

    let isValid = true; 


    document.querySelectorAll('.error-message').forEach((error) => {
        error.textContent = '';
    });


    if (!username) {
        document.getElementById('username-error-message').textContent = "Vui lòng nhập tên tài khoản.";
        isValid = false;
    }


    if (!email) {
        document.getElementById('email-error-message').textContent = "Vui lòng nhập email.";
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('email-error-message').textContent = "Email không hợp lệ.";
        isValid = false;
    }


    if (!phoneNumber) {
        document.getElementById('p-number-error-message').textContent = "Vui lòng nhập số điện thoại.";
        isValid = false;
    } else if (!validatePhoneNumber(phoneNumber)) {
        document.getElementById('p-number-error-message').textContent = "Số điện thoại không hợp lệ.";
        isValid = false;
    }


    if (!password) {
        document.getElementById('password-error-message').textContent = "Vui lòng nhập mật khẩu.";
        isValid = false;
    } else if (password.length < 8) {
        document.getElementById('password-error-message').textContent = "Mật khẩu phải có ít nhất 8 ký tự.";
        isValid = false;
    }


    if (!rePassword) {
        document.getElementById('re-pass-error-message').textContent = "Vui lòng nhập lại mật khẩu.";
        isValid = false;
    } else if (password !== rePassword) {
        document.getElementById('re-pass-error-message').textContent = "Mật khẩu xác nhận không khớp.";
        isValid = false;
    }

    if (!isValid) {
        return false; 
    }


    alert('Đăng ký thành công!');
    return true;
}


function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}


function validatePhoneNumber(phoneNumber) {
    const phonePattern = /^[0-9]{10,11}$/; 
    return phonePattern.test(phoneNumber);
}
