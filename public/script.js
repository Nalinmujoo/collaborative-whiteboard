let canvas = document.getElementById('canvas');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var io = io.connect('http://localhost:8080');

let ctx = canvas.getContext('2d');

let x, y, w, h;
let mouseHeldDown = false;

window.addEventListener('mousedown', (e) => {
    let data = {x, y}
    io.emit('down', data)
    
    ctx.moveTo(x, y);
    // ctx.beginPath();
    // ctx.fillStyle = 'red';
    // ctx.fillRect(x, y, w, h);
    mouseHeldDown = true;
});

window.addEventListener('mouseup', (e) => {
    mouseHeldDown = false;
});

io.on('someoneMouseDown', (data) => {
    ctx.moveTo(data.x, data.y);
    // mouseHeldDown = true;
});

window.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
    // console.log(x, y);

    if (mouseHeldDown) {
        let data = {x, y}
        io.emit('draw', data)
        
        ctx.lineTo(x, y);
        ctx.stroke();
    }
});

io.on('someoneDrawing', (data) => {
    ctx.lineTo(data.x, data.y);
    ctx.stroke();
})