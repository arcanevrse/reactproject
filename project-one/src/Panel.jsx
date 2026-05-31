import { useState } from "react";

export function Panel() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <p>{isOpen ? "Panel is Open" : "Panel is closed"}</p>
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setTimeout(() => setIsOpen(false), 2000);
        }}
      >
        {isOpen ? "Close" : "Open"}
      </button>
    </>
  );
}
