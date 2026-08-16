import React, { useState } from "react";

function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
      <label>
        <strong>Password</strong>
      </label>

      <br />
      <br />

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        style={{
          width: "200px",
          padding: "10px",
        }}
      />

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        style={{
          padding: "10px",
          marginLeft: "5px",
        }}
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default PasswordInput;