import React, { useState } from "react";
import Count from "./Count";

const User = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Count count={count} setCount={setCount} />
    </div>
  );
};

export default User;
