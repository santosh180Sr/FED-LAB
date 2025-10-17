import React from "react";
import Card from "/Card";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <Card>
        <h2>My First Card</h2>
        <p>This is some description text.</p>
      </Card>

      <Card>
        <h2>Second Card</h2>
        <button>Click Me</button>
      </Card>
    </div>
  );
}

export default App;