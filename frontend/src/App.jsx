import { useEffect, useState } from "react";

import io from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [users, setUsers] = useState([]);

  const [watchId, setWatchId] = useState(null);



  const handleSubmit = () => {

    const newUser = {

      id: Date.now(),

      username,

      password,

      location: {}

    };



    setUsers((prev) => [...prev, newUser]);



    setUsername("");

    setPassword("");

  };



  const handleTrack = (user) => {



    // stop previous tracking

    if (watchId !== null) {

      navigator.geolocation.clearWatch(watchId);

    }



    socket.emit("join-room", user.username);



    const id = navigator.geolocation.watchPosition(

      (position) => {



        const data = {

          roomId: user.username,

          latitude:
            position.coords.latitude + Math.random() / 1000,

          longitude:
            position.coords.longitude + Math.random() / 1000

        };



        socket.emit("send-location", data);

      },

      (error) => {

        console.log(error);

      },

      {

        enableHighAccuracy: true,

        maximumAge: 0,

        timeout: 5000

      }

    );



    setWatchId(id);

  };



  useEffect(() => {



    socket.on("receive-location", (data) => {



      setUsers((prevUsers) =>

        prevUsers.map((user) =>

          user.username === data.roomId

            ? { ...user, location: data }

            : user

        )

      );

    });



    return () => {

      socket.off("receive-location");

    };



  }, []);





  return (

    <div style={{ padding: "20px" }}>



      <h1>Live Tracking</h1>



      <input

        type="text"

        placeholder="Enter Username"

        value={username}

        onChange={(e) => setUsername(e.target.value)}

      />



      <br /><br />



      <input

        type="password"

        placeholder="Enter Password"

        value={password}

        onChange={(e) => setPassword(e.target.value)}

      />



      <br /><br />



      <button onClick={handleSubmit}>

        Submit

      </button>



      <hr />



      {

        users.map((user) => (

          <div

            key={user.id}

            style={{

              border: "1px solid black",

              padding: "10px",

              marginBottom: "20px",

              width: "300px"

            }}

          >



            <h3>{user.username}</h3>



            <p>{user.password}</p>



            <button

              onClick={() => handleTrack(user)}

            >

              Track Location

            </button>



            <h4>Latitude:</h4>

            <p>{user.location.latitude}</p>



            <h4>Longitude:</h4>

            <p>{user.location.longitude}</p>



          </div>

        ))

      }



    </div>

  );

}



export default App;