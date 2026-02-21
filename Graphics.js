const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const canvasWidth = canvas.width;
const canvasHeight = canvas.height;

function clear(color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
}

function drawRect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x - width / 2, canvasHeight - (y + height / 2), width, height);
}

class GameLoop {
    constructor(loop) {
        this.loop = loop;
        this.#loop(this);
    }

    #loop(obj) {
        (obj.loop ?? (() => { }))();
        requestAnimationFrame(() => obj.#loop(obj));
    }
}