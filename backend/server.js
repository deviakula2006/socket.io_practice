// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");

// const app = express();

// app.use(cors());

// const server = http.createServer(app);

// const io = new Server(server, {
//   cors: {
//     origin: "*"
//   }
// });

// io.on("connection", (socket) => {

//   console.log("User Connected");

//   socket.on("send-location", (data) => {

//     console.log(data);

//     io.emit("receive-location", data);

//   });

//   socket.on("disconnect", () => {

//     console.log("User Disconnected");

//   });

// });

// server.listen(5000, () => {
//   console.log("Server Started");
// });



const express = require("express");

const http = require("http");

const { Server } = require("socket.io");

const cors = require("cors");



const app = express();



app.use(cors());



const server = http.createServer(app);



const io = new Server(server, {

   cors: {

      origin: "*"

   }

});



io.on("connection", (socket) => {

   console.log("User Connected");



   socket.on("join-room", (roomId) => {

      socket.join(roomId);

      console.log(`Joined Room: ${roomId}`);

   });



   socket.on("send-location", (data) => {

      io.to(data.roomId).emit(

         "receive-location",

         data

      );

   });



   socket.on("disconnect", () => {

      console.log("User Disconnected");

   });

});



server.listen(5000, () => {

   console.log("Server Started");

});
