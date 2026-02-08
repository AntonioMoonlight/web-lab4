document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const msg = document.getElementById('message');

    // Сразу проверяем сессию
    fetch('/api/auth/check')
        .then(res => { if(res.ok) window.location.href = 'main.html'; });

    async function sendAuth(type) {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if(!username || !password) {
            msg.innerText = "Введите логин и пароль";
            return;
        }

        try {
            const response = await fetch(`api/auth/${type}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            if (response.ok) {
                window.location.href = 'main.html';
            } else if (response.status === 401) {
                msg.innerText = "Ошибка: неверные данные";
            } else if (response.status === 409) {
                msg.innerText = "Ошибка: пользователь уже существует";
            } else {
                msg.innerText = "Ошибка сервера: " + response.status;
            }
        } catch (e) {
            msg.innerText = "Сервер недоступен";
        }
    }

    loginBtn.onclick = () => sendAuth('login');
    registerBtn.onclick = () => sendAuth('register');
});