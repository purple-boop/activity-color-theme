const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.set('view engine', 'ejs');
app.use(express.static('public'));

let currentColor = '#ffffff'; // default color

app.get('/', function (req, res) {
  res.render('index');
});

io.on('connection', function (socket) {
  console.log('A user connected:', socket.id);

  //send the current color to the newly connected user
  socket.emit('update_color', currentColor);

  //listen when a user changes the color
  socket.on('change_color', function (color) {
    currentColor = color;
    io.emit('update_color', color); //broadcast to everyone
  });

  socket.on('disconnect', function () {
    console.log('User disconnected:', socket.id);
  });
});

http.listen(8000, function () {
  console.log('Server running at http://localhost:8000');
});