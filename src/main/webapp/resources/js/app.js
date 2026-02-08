document.addEventListener('DOMContentLoaded', async () => {
    const body = document.getElementById('mainBody');
    const userInfo = document.getElementById('userInfo');
    const logoutBtn = document.getElementById('logoutBtn');

    // 1. ПРОВЕРКА ДОСТУПА
    try {
        const res = await fetch('api/auth/check');
        if (!res.ok) {
            window.location.href = 'index.html';
            return;
        }
        const data = await res.json();
        userInfo.innerText = `Вы вошли как: ${data.username}`;
        body.classList.remove('hidden'); // Показываем страницу
    } catch (e) {
        window.location.href = 'index.html';
    }

    // 2. ВЫХОД
    logoutBtn.onclick = async () => {
        await fetch('api/auth/logout', { method: 'POST' });
        window.location.href = 'index.html';
    };



    const API_URL = 'api/results';

    function addRowToTable(res) {
        const tbody = document.querySelector('#resultsTable tbody');

        const row = `<tr>
            <td>${res.x}</td>
            <td>${res.y}</td>
            <td>${res.r}</td>
            <td>${res.hit ? 'Попал' : 'Мимо'}</td>
            <td>${res.queryTime}</td>
        </tr>`;

        tbody.insertAdjacentHTML('beforeend', row);
    }

    document.getElementById('pointForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const payload = {
            x: document.getElementById('x').value,
            y: document.getElementById('y').value,
            r: document.getElementById('r').value
        };

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            const newResult = await response.json();

            addRowToTable(newResult);

        } else {
            alert("Ошибка при сохранении");
        }
    });
});