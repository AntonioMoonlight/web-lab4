function handleGraphClick(event) {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();

    const scale = 50;
    const cx = 200;
    const cy = 200;

    const xPix = event.clientX - rect.left;
    const yPix = event.clientY - rect.top;


    const rInput = document.querySelector('input[name="mainForm:rField"]:checked');
    if (!rInput) {
        alert("Сначала выберите радиус R");
        return;
    }


    const xCalc = ((xPix - cx) / scale).toFixed(2);
    const yCalc = ((cy - yPix) / scale).toFixed(2);

    console.log("Клик в пикселях:", xPix, yPix);
    console.log("Отправка на сервер:", xCalc, yCalc);

    window.sendGraphClick([
            {name: 'xMath', value: xCalc},
            {name: 'yMath', value: yCalc}
        ]);
}