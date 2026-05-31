import { useState } from "react";
export function TodoList() {
  const [text, setText] = useState("");
  const [list, updateList] = useState(["Emma ", "Dak "]);
  return (
    <>
      <div>
        {list.map((items, index) => (
          <div className="flex mb-2 gap-2 text-center" key={index}>
            <p>{items}</p>
            <button
              className="border pl-1 pr-1 text-center m-0 pt-0 pb-0 rounded"
              onClick={() => updateList(list.filter((_, i) => i !== index))}
            >
              Clear
            </button>
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          className="border"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex">
          <button
            className="border pl-1 pr-1 text-center m-0"
            onClick={() => {
              if (text.trim() === "") return;
              updateList([...list, text]);
              setText("");
            }}
          >
            Add
          </button>
          <button
            className="border pl-1 pr-1 text-center m-0"
            onClick={() => {
              updateList([""]);
            }}
          >
            clear
          </button>
        </div>
      </div>
    </>
  );
}
