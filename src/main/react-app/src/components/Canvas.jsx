import React, { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';

function GraphCanvas({ currentR, onCanvasClick }) {
    const canvasRef = useRef(null);
    const results = useSelector(state => state.points.results);

    const SIZE = 500;
    const SCALE = 75;

    useEffect(() => {
        drawGraph();
    }, [results, currentR]);

    function drawGraph() {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const center = SIZE / 2;
        const pixelRatio = 5;
        canvas.style.width = SIZE + "px";
        canvas.style.height = SIZE + "px";
        canvas.width = SIZE * pixelRatio;
        canvas.height = SIZE * pixelRatio;
        ctx.scale(pixelRatio, pixelRatio);

        ctx.clearRect(0, 0, SIZE, SIZE);

        if (currentR > 0) {
            ctx.fillStyle = "rgba(99, 102, 241, 0.5)";
            const rPx = currentR * (SCALE);

            ctx.beginPath();
            // 4Q rect
            ctx.fillRect(center, center, rPx / 2, rPx);

            // 1Q triangle
            ctx.moveTo(center, center);
            ctx.lineTo(center + rPx/2, center);
            ctx.lineTo(center, center - rPx);

            // 3Q arc
            ctx.moveTo(center, center);
            ctx.arc(center, center, rPx / 2, Math.PI,  Math.PI / 2, true);
            ctx.fill();
        }
        // Axes
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, center); ctx.lineTo(SIZE, center);
        ctx.moveTo(center, 0); ctx.lineTo(center, SIZE);
        ctx.stroke();

        const ticks = [];
        for (let i = -30; i <= 30; i += 5) {
            if (i === 0) continue;
            ticks.push(i / 10);
        }

        ctx.strokeStyle = "black";
        ctx.fillStyle = "black";
        ctx.font = "14px monospace";

        ticks.forEach(t => {
            const xPos = center + (t * SCALE);
            const yPos = center - (t * SCALE);
            // X-axis ticks
            ctx.beginPath();
            ctx.moveTo(xPos, center - 5);
            ctx.lineTo(xPos, center + 5);
            ctx.stroke();
            // Y-axis ticks
            ctx.beginPath();
            ctx.moveTo(center - 5, yPos);
            ctx.lineTo(center + 5, yPos);
            ctx.stroke();
            // Tick labels
            const tickLabel = t.toFixed(1);
            ctx.fillText(tickLabel, xPos - 10, center + 20);
            ctx.fillText(tickLabel, center + 10, yPos + 5);
            ctx.fillText("0", center + 10, center + 20);
        });

        results.forEach(res => {
            const xPx = center + (res.x * (SCALE / currentR));
            const yPx = center - (res.y * (SCALE / currentR));

            ctx.beginPath();
            ctx.arc(xPx, yPx, 5, 0, Math.PI * 2);
            ctx.fillStyle = res.hit ? "#4caf50" : "#f44336";
            ctx.fill();
            ctx.strokeStyle = "white";
            ctx.stroke();
        });
    }

    const handleClick = (e) => {
        if (!currentR || currentR <= 0) {
            alert("Для начала выберите радиус!");
            return;
        }

        const rect = canvasRef.current.getBoundingClientRect();
        const xPx = e.clientX - rect.left;
        const yPx = e.clientY - rect.top;

        const center = SIZE / 2;

        const x = ((xPx - center) / SCALE) * currentR;
        const y = ((center - yPx) / SCALE) * currentR;

        onCanvasClick(x.toFixed(2), y.toFixed(2));
    };

    return (
        <div className="canvas-container">
            <canvas
                ref={canvasRef}
                width={SIZE}
                height={SIZE}
                onClick={handleClick}
            />
        </div>
    );
}

export default GraphCanvas;