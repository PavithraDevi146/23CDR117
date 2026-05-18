import { useState } from "react";
import "./App.css";

function App() {

  const [selectedMessage, setSelectedMessage] = useState(
    "Click a button to view notification"
  );

  const notifications = [

    {
      id: "d146095a-0d86-4a34-9e69-3900a14576bc",
      type: "Result",
      message: "mid-sem",
      timestamp: "2026-04-22 17:51:30"
    },

    {
      id:"b283218f-ea5a-4b7c-93a9-1f2f240d64b0",
      type: "Placement",
      message: "CSX Corporation hiring",
      timestamp: "2026-04-22 17:51:18"
    },

    {
      id: "c394329g-fb6b-5c8d-04b0-2g3g351e75c1",
      type: "Event",
      message: "farewell",
      timestamp: "2026-04-22 17:51:06"
    },
    {
      id:"e40543ah-gc7c-6d9e-15c1-3h4h462f86d2",
      type: "Result",
      message: "mid-sem",
      timestamp: "2026-04-22 17:50:54"
    },
    {
      id: "f50654bi-hd8d-7e0f-26d2-4i5i573g97e3",
      type: "Result",
      message: "Project-review",
      timestamp: "2026-04-22 17:50:42"
    },
    {
      id: "g61765cj-ie9e-8f1g-37d3-5j6j684h08f4",
      type: "Result",
      message: "external",
      timestamp: "2026-04-22 17:50:30"
    },
    {
      id: "h72876dk-jf0f-9g2h-48e4-6k7k795i19g5",
      type: "Result",
      message: "Project-review",
      timestamp: "2026-04-22 17:50:18"
    },
    {
      id: "i83987el-kg1g-0h3i-59f5-7l8l906j2ah6",
      type: "Event",
      message: "tech-fest",
      timestamp: "2026-04-22 17:50:06"
    },
    {
      id: "j94098fm-lh2h-1i4j-6ag6-8m9m017k3bi7",
      type: "Result",
      message: "Project-review",
      timestamp: "2026-04-22 17:49:54"
    },
    {
      id: "k05109gn-mi3i-2j5k-7bh7-9n0n128l4cj8",
      type: "Placement",
      message: "Advanced Micro Devices Inc. hiring",
      timestamp: "2026-04-22 17:49:42"
    }

  ];

  function handleNotification(message) {

    console.log(message);

    setSelectedMessage(message);

  }

  return (

    <div className="container">

      <h1>Campus Notifications</h1>

      <div className="selected-box">

        <h2>{selectedMessage}</h2>

      </div>

      {
        notifications.map((item) => (

          <div className="card" key={item.id}>

            <h3>{item.type}</h3>

            <p>{item.message}</p>

            <small>{item.time}</small>

            <br />
            <br />

            <button
              onClick={() => handleNotification(item.message)}
            >
              View Notification
            </button>

          </div>

        ))
      }

    </div>

  );
}

export default App;