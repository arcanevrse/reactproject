import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  return (
    <div className="flex flex-col items-center justify-center">
      <p className="text-2xl mb-2">{count}</p>
      <div className="flex gap-2">
        <button
          className="rounded border pl-1 pr-1 text-center"
          onClick={() => {
            setCount(count + 1);
            setMessage("Add was clicked");
            setTimeout(() => setMessage(""), 2000);
          }}
        >
          Add
        </button>
        <button
          className="border rounded pl-1 pr-1 text-center"
          onClick={() => {
            setCount(0);
            setMessage("Reset Was Clicked");
            setTimeout(() => setMessage(""), 2000);
          }}
        >
          Reset
        </button>
        <button
          className="border rounded pl-1 pr-1 text-center"
          onClick={() => {
            setCount(count - 1);
            setMessage("Reset Was Clicked");
            setTimeout(() => setMessage(""), 2000);
          }}
        >
          Dec
        </button>
      </div>
      <p>{message}</p>
    </div>
  );
}
