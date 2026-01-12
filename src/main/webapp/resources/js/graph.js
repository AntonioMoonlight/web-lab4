function handleGraphClick(event) {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();

    const xPix = event.clientX - rect.left;
    const yPix = event.clientY - rect.top;

    const rInput = document.querySelector('input[name="mainForm:rField"]:checked');
    if (!rInput) {
        alert("Сначала выберите радиус R");
        return;
    }


    const xCalc = ((xPix - 200) / 50).toFixed(2);
    const yCalc = ((200 - yPix) / 50).toFixed(2);

    console.log("Клик в пикселях:", xPix, yPix);
    console.log("Отправка на сервер:", xCalc, yCalc);

    window.sendGraphClick([
            {name: 'xMath', value: xCalc},
            {name: 'yMath', value: yCalc}
        ]);
}