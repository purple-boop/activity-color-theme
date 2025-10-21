$(function() {
  const socket = io();

  socket.on('update_color', function(color) {
    $('body').css('background-color', color);
  });

  //light mode
  $('#light').click(function() {
    socket.emit('change_color', '#ffffff');
  });

  //dark mode
  $('#dark').click(function() {
    socket.emit('change_color', '#333333');
  });

  //random
  $('#random').click(function() {
    const rgb = ['a', 'b', 'c', 'd', 'e', 'f', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    let color = '#';
    for (let i = 0; i < 6; i++) {
      const x = Math.floor(Math.random() * 16);
      color += rgb[x];
    }
    socket.emit('change_color', color);
  });
});
