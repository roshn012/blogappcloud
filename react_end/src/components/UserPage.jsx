import React, { useState } from "react";

const UserPage = () => {
  const [name, setName] = useState("");

  return (
    <div>
      <label>Enter your name </label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
      <br />
        <p>Hello {name}</p>
        <button>click me</button>
    </div>
  );
};

export default UserPage;