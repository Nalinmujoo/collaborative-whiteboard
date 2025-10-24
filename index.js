let express = require('express');
let app = express();
let httpServer = require('http').Server(app);
let io = require('socket.io')(httpServer);

app.use(express.static('public'));

let connections = [];

io.on('connection', (socket) => {
    console.log(socket.id, 'has connected');

    connections.push(socket)

    socket.on('disconnect', () => {
        console.log(socket.id, 'has disconnected');
        connections = connections.filter((conn) => conn.id !== socket.id);
    });

    socket.on('draw', (data) => {
        connections.forEach((conn) => {
            if(conn.id !== socket.id) {
                conn.emit('someoneDrawing', data)
            }
        })
    })

    socket.on('down', (data) => {
        connections.forEach((conn) => {
            if(conn.id !== socket.id) {
                conn.emit('someoneMouseDown', data)
            }
        })
    })
});

let PORT = process.env.PORT || 8080;

httpServer.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
