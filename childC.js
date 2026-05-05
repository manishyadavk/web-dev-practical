import React, { useContext } from "react";
import UserContext from "../context/UserContext";

function ChildC() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Child C</h2>
      <h3>User: {user}</h3>
    </div>
  );
}

export default ChildC;