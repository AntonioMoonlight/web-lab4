function startClock() {
    const timeElement = document.querySelector('.clock-time');
    const dateElement = document.querySelector('.clock-date');

    function update() {
        const now = new Date();

        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        const timeStr = hh + ':' + mm + ':' + ss;

        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        const dateStr = day + '/' + month + '/' + year;

        if (timeElement) timeElement.textContent = timeStr;
        if (dateElement) dateElement.textContent = dateStr;
    }

    update();
    setInterval(update, 8000);
}

document.addEventListener('DOMContentLoaded', startClock);