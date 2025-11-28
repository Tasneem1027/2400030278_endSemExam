import React, { useState } from "react";
import Input from "./Components/Input";

import Card from "./Components/card";
import Button from "./Components/Button";

const App = () => {
  const [name, setName] = useState("");

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f5f5f5",
      }}
    >
      <h2>Reusable UI Demo</h2>

      {/* Input */}
      <Input
        placeholder="Enter your name"
        borderColor="blue"
        onChange={(e) => setName(e.target.value)}
      />

      {/* Card with personalized greeting */}
      <Card
        title="Personalized Greeting"
        content={`Welcome, ${name || "Guest"}!`}
        bgColor="#d1f7c4"
      />

      {/* Section with another Card */}
      <section
        style={{
          marginTop: "20px",
          padding: "15px",
          backgroundColor: "#fff3e0",
          borderRadius: "8px",
        }}
      >
        <h3>About Section</h3>
        <p>This section can hold extra content or description.</p>

        <Card
          title="Card Title"
          content="This card is inside the section."
          bgColor="#fce4ec"
        />
      </section>

      {/* Button */}
      <Button
        text="Submit"
        color="green"
        onClick={() => alert(`Submitted by ${name || "Guest"}`)}
      />
    </div>
  );
};

export default App;