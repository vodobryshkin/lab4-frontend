const rLength = 250;
const DEFAULT_R_NAME = "R";

export function initCanvas(canvasRef, props, emit) {
    const canvas = canvasRef.value;
    if (!canvas) {
        console.warn("Canvas not found");
        return {
            redraw: () => {},
            destroy: () => {},
        };
    }

    function getCurrentRName() {
        const r = props.r;
        if (!r || r < 1 || r > 4) return DEFAULT_R_NAME;
        return String(r);
    }

    function draw(rName = getCurrentRName()) {
        if (Number(rName) < 1 || Number(rName) > 4) {
            rName = DEFAULT_R_NAME;
        }

        drawCoordinatePlane(canvas, rName);
        drawAreas(canvas);

        if (rName === DEFAULT_R_NAME) return;

        drawPoints(canvas, Number(rName));
    }

    function drawCoordinatePlane(canvas, rName) {
        const ctx = canvas.getContext("2d");

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = "#38251a";
        ctx.lineCap = "round";
        ctx.lineWidth = 3;
        ctx.font = "26px Arial";
        ctx.fillStyle = "#38251a";

        let halfRName =
            rName === DEFAULT_R_NAME ? "R/2" : String(Number(rName) / 2);

        ctx.beginPath();
        // оси
        ctx.moveTo(0, canvas.height / 2);
        ctx.lineTo(canvas.width, canvas.height / 2);
        ctx.moveTo(canvas.width / 2, 0);
        ctx.lineTo(canvas.width / 2, canvas.height);

        // стрелки
        ctx.moveTo(canvas.width, canvas.height / 2);
        ctx.lineTo(canvas.width - 15, canvas.height / 2 - 7);
        ctx.moveTo(canvas.width, canvas.height / 2);
        ctx.lineTo(canvas.width - 15, canvas.height / 2 + 7);

        ctx.moveTo(canvas.width / 2, 0);
        ctx.lineTo(canvas.width / 2 - 7, 15);
        ctx.moveTo(canvas.width / 2, 0);
        ctx.lineTo(canvas.width / 2 + 7, 15);

        ctx.fillText("x", canvas.width - 20, canvas.height / 2 + 20);
        ctx.fillText("y", canvas.width / 2 + 12, 12);

        // дальше всё как у тебя: деления по x/y...
        // x -R
        ctx.moveTo(canvas.width / 2 - rLength, canvas.height / 2 + 10);
        ctx.lineTo(canvas.width / 2 - rLength, canvas.height / 2 - 10);
        ctx.fillText(
            `-${rName}`,
            canvas.width / 2 - rLength - 14,
            canvas.height / 2 - 15
        );

        // x -R/2
        ctx.moveTo(canvas.width / 2 - rLength / 2, canvas.height / 2 + 10);
        ctx.lineTo(canvas.width / 2 - rLength / 2, canvas.height / 2 - 10);
        ctx.fillText(
            `-${halfRName}`,
            canvas.width / 2 - rLength / 2 - 24,
            canvas.height / 2 - 15
        );

        // x R/2
        ctx.moveTo(canvas.width / 2 + rLength / 2, canvas.height / 2 + 10);
        ctx.lineTo(canvas.width / 2 + rLength / 2, canvas.height / 2 - 10);
        ctx.fillText(
            `${halfRName}`,
            canvas.width / 2 + rLength / 2 - 14,
            canvas.height / 2 - 15
        );

        // x R
        ctx.moveTo(canvas.width / 2 + rLength, canvas.height / 2 + 10);
        ctx.lineTo(canvas.width / 2 + rLength, canvas.height / 2 - 10);
        ctx.fillText(
            `${rName}`,
            canvas.width / 2 + rLength - 7,
            canvas.height / 2 - 15
        );

        // y -R
        ctx.moveTo(canvas.width / 2 - 10, canvas.height / 2 + rLength);
        ctx.lineTo(canvas.width / 2 + 10, canvas.height / 2 + rLength);
        ctx.fillText(
            `-${rName}`,
            canvas.width / 2 + 14,
            canvas.height / 2 + rLength + 7
        );

        // y -R/2
        ctx.moveTo(canvas.width / 2 - 10, canvas.height / 2 + rLength / 2);
        ctx.lineTo(canvas.width / 2 + 10, canvas.height / 2 + rLength / 2);
        ctx.fillText(
            `-${halfRName}`,
            canvas.width / 2 + 14,
            canvas.height / 2 + rLength / 2 + 7
        );

        // y R/2
        ctx.moveTo(canvas.width / 2 - 10, canvas.height / 2 - rLength / 2);
        ctx.lineTo(canvas.width / 2 + 10, canvas.height / 2 - rLength / 2);
        ctx.fillText(
            `${halfRName}`,
            canvas.width / 2 + 14,
            canvas.height / 2 - rLength / 2 + 7
        );

        // y R
        ctx.moveTo(canvas.width / 2 - 10, canvas.height / 2 - rLength);
        ctx.lineTo(canvas.width / 2 + 10, canvas.height / 2 - rLength);
        ctx.fillText(
            `${rName}`,
            canvas.width / 2 + 14,
            canvas.height / 2 - rLength + 7
        );

        ctx.stroke();
        ctx.closePath();
    }

    function drawAreas(canvas) {
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "rgba(54,134,48,0.5)";

        ctx.beginPath();
        ctx.lineCap = "round";
        ctx.lineWidth = 1;

        // прямоугольник
        ctx.rect(
            canvas.width / 2,
            canvas.height / 2,
            -rLength / 2,
            -rLength
        );

        // треугольник
        ctx.moveTo(canvas.width / 2, canvas.height / 2);
        ctx.lineTo(canvas.width / 2 - rLength / 2, canvas.height / 2);
        ctx.lineTo(canvas.width / 2, canvas.height / 2 + rLength / 2);
        ctx.lineTo(canvas.width / 2, canvas.height / 2);

        // четверть круга
        ctx.arc(
            canvas.width / 2,
            canvas.height / 2,
            rLength / 2,
            1.5 * Math.PI,
            2 * Math.PI,
            false
        );

        ctx.fill();
        ctx.closePath();
    }

    function drawPoint(canvas, x, y, rCurrent, status) {
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = status
            ? "rgb(83,239,60)"
            : "rgba(211,28,28,0.8)";

        const unit = rLength / rCurrent;
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;

        const px = x * unit + cx;
        const py = -y * unit + cy;

        ctx.beginPath();
        ctx.arc(px, py, 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.closePath();
    }

    function drawPoints(canvas, rCurrent) {
        (props.hits || []).forEach(({ x, y, status }) => {
            drawPoint(canvas, x, y, rCurrent, status);
        });
    }

    function onCanvasClick(evt) {
        const r = props.r;
        if (!r || r < 1 || r > 4) return;

        const rect = canvas.getBoundingClientRect();
        const px = evt.clientX - rect.left;
        const py = evt.clientY - rect.top;

        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const unit = rLength / r;

        const x = +(((px - cx) / unit).toFixed(3));
        const y = +((-(py - cy) / unit).toFixed(3));

        emit("canvas-click", { x, y });
    }

    canvas.addEventListener("click", onCanvasClick);
    draw(getCurrentRName());

    return {
        redraw() {
            draw(getCurrentRName());
        },
        destroy() {
            canvas.removeEventListener("click", onCanvasClick);
        },
    };
}
