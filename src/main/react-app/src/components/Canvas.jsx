import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';

const GraphCanvas = ({ currentR, onCanvasClick }) => {
    const canvasRef = useRef(null);
    const results = useSelector(state => state.points.results);

    // Configuration
    const SIZE = 400; // Total canvas width/height
    const SCALE = 150; // Pixels per 1 unit (R)
    const OFFSET = 150;

    useEffect(() => {
        drawGraph();
    }, [results, currentR]);

    const drawGraph = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const center = SIZE / 2;

        // 1. Clear Canvas
        ctx.clearRect(0, 0, SIZE, SIZE);

        // 2. Draw Geometric Shapes (The Area)
        if (currentR > 0) {
            ctx.fillStyle = "rgba(99, 102, 241, 0.5)"; // Use your Indigo primary color
            const rPx = currentR * (SCALE); // Adjust scale based on R=1 is SCALE pixels

            ctx.beginPath();
            // 4Q rect
            ctx.fillRect(center, center, rPx / 2, - rPx);

            // 1Q triangle
            ctx.moveTo(center, center);
            ctx.lineTo(center + rPx/2, center);
            ctx.lineTo(center, center + rPx);

            // 3Q arc
            ctx.moveTo(center, center);
            ctx.arc(center, center, rPx / 2, Math.PI,  Math.PI / 2, true);
            ctx.fill();
        }

        // 3. Draw Axes
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, center); ctx.lineTo(SIZE, center);
        ctx.moveTo(center, 0); ctx.lineTo(center, SIZE);
        ctx.stroke();

        const tickMultipliers = [-1, -0.5, 0.5, 1];

        ctx.strokeStyle = "black";
        ctx.fillStyle = "black";
        ctx.font = "14px monospace";

        tickMultipliers.forEach(m => {
            const xPos = center + (m * OFFSET);
            const yPos = center - (m * OFFSET); // Minus because Y is inverted in Canvas

            ctx.beginPath();
            ctx.moveTo(xPos, center - 5);
            ctx.lineTo(xPos, center + 5);
            ctx.stroke();

            const xLabel = (m * currentR).toString()
            ctx.fillText(xLabel, xPos - 10, center + 25);

            ctx.beginPath();
            ctx.moveTo(center - 5, yPos);
            ctx.lineTo(center + 5, yPos);
            ctx.stroke();

            // Calculate Label for Y
            const yLabel = (m * currentR).toString()
            ctx.fillText(yLabel, center + 12, yPos + 5);
        });

        results.forEach(res => {
            const xPx = center + (res.x * (SCALE / currentR));
            const yPx = center - (res.y * (SCALE / currentR));

            ctx.beginPath();
            ctx.arc(xPx, yPx, 4, 0, Math.PI * 2);
            ctx.fillStyle = res.hit ? "#4caf50" : "#f44336";
            ctx.fill();
            ctx.strokeStyle = "white";
            ctx.stroke();
        });
    };

    const handleClick = (e) => {
        if (!currentR || currentR <= 0) {
            alert("Please select a valid R first!");
            return;
        }

        const rect = canvasRef.current.getBoundingClientRect();
        const xPx = e.clientX - rect.left;
        const yPx = e.clientY - rect.top;

        const center = SIZE / 2;

        const x = ((xPx - center) / SCALE) * currentR;
        const y = ((center - yPx) / SCALE) * currentR;

        // Send to parent component to handle fetch
        onCanvasClick(x.toFixed(2), y.toFixed(2));
    };

    return (
        <div className="canvas-container" style={{ textAlign: 'center', margin: '20px' }}>
            <canvas
                ref={canvasRef}
                width={SIZE}
                height={SIZE}
                onClick={handleClick}
                style={{
                    cursor: 'crosshair',
                    background: 'white',
                    border: '2px solid black',
                    boxShadow: '8px 8px 0px black'
                }}
            />
        </div>
    );
};

export default GraphCanvas;