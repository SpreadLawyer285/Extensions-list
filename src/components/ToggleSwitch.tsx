import { useState } from "react";

function ToggleSwitch() {
  const [toggle, setToggle] = useState(false);

  return (
    <div
      className="flex items-center justify-start w-[6rem] h-[2rem] bg-gray-200 rounded-full p-1 transform transition-transform duration-300 ease-in-out"
      style={{
        justifyContent: toggle ? "flex-end" : "flex-start",
        backgroundColor: toggle ? "#4ade80" : "#e5e7eb",
      }}
    >
      <button
        className="bg-white w-[25px] h-[25px] rounded-full shadow-md transform transition-transform duration-300 ease-in-out cursor-pointer"
        onClick={() => setToggle(!toggle)}
      />
    </div>
  );
}

export default ToggleSwitch;
