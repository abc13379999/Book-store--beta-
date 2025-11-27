function validateForm() {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !email || !password) {
        if (!username) {
            document.getElementById('username-error-message').textContent = "Bạn cần nhập đầy đủ thông tin";
        }
        if (!email) {
            document.getElementById('email-error-message').textContent = "Bạn cần nhập đầy đủ thông tin";
        }
        if (!password) {
            document.getElementById('password-error-message').textContent = "Bạn cần nhập đầy đủ thông tin";
        }
        return false;
    }


    if (!validateEmail(email)) {
        errorMessage.textContent = "Bạn nhập chưa đúng";
        return false;
    }

    errorMessage.textContent = ""; 
    alert('Đăng nhập thành công!');
    return true;
}

function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}
