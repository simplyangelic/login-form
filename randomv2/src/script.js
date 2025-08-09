function togglePassword(id) {
    const field = document.getElementById(id);
    field.type = field.type === "password" ? "text" : "password";
}

const strengthMeter = document.getElementById('strengthMeter');
const signupPassword = document.getElementById('signupPassword');

if (signupPassword && strengthMeter) {
    signupPassword.addEventListener('input', () => {
        const val = signupPassword.value;
        let strength = 0;
        if (val.length > 6) strength++;
        if (/[A-Z]/.test(val)) strength++;
        if (/[0-9]/.test(val)) strength++;
        if (/[^A-Za-z0-9]/.test(val)) strength++;

        strengthMeter.className = 'strength-meter';
        if (strength <= 1) strengthMeter.classList.add('weak');
        else if (strength === 2) strengthMeter.classList.add('medium');
        else strengthMeter.classList.add('strong');
    });
}

const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        themeToggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌑';
    });
}
