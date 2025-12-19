import React from "react";
import "./App.css";
import { useState } from "react";

const data = [
  { id: 1, name: "Arpit" },
  { id: 2, name: "Garima" },
  { id: 3, name: "Dhruv" },
  { id: 4, name: "Parth" },
];
export default function App() {
  const [storedItems, setStoredItems] = useState(data);

  const [selectedItems, setSelectedItems] = useState([]);
  const [transition, setTransition] = useState([]);

  console.log(selectedItems);
  function handelLeft() {
    setStoredItems([...storedItems, ...selectedItems]);

    const copy = [...transition];
    const copy2 = [...selectedItems];

    for (let i = 0; i < copy2.length; i++) {
      for (let j = 0; j < copy.length; j++) {
        if (copy[j].id === copy2[i].id) {
          copy.splice(j, 1);
        }
      }
    }
    setTransition(copy);
    setSelectedItems([]);
  }
  function handelRight() {
    setTransition([...transition, ...selectedItems]);
    const copy = [...storedItems];
    const copy2 = [...selectedItems];

    for (let i = 0; i < copy2.length; i++) {
      for (let j = 0; j < copy.length; j++) {
        if (copy[j].id === copy2[i].id) {
          copy.splice(j, 1);
        }
      }
    }
    setStoredItems(copy);
    setSelectedItems([]);

    // for (let i = 0; i < selectedItems.length; i++) {
    //   console.log(selectedItems[i].id);
    // }

    if (transition.length > 0) {
      setStoredItems(
        storedItems.filter(
          (obj) => obj.id !== selectedItems.map((obj) => obj.id)
        )
      );
    }
  }

  function handelClick(clickedId) {
    const findId = storedItems.find((obj) => obj.id === clickedId);

    setSelectedItems([...selectedItems, findId]);

    console.log(selectedItems);
  }

  function handelClick2(clickedId) {
    const findId = transition.find((obj) => obj.id === clickedId);

    setSelectedItems([...selectedItems, findId]);

    console.log(selectedItems);
  }

  return (
    <div className="main">
      <div className="box-1">
        {storedItems.map((obj) => {
          return (
            <label
              key={obj.id}
              htmlFor=""
              onClick={() => {
                handelClick(obj.id);
              }}
            >
              <input type="checkbox" />
              <label htmlFor="">{obj.name}</label>
            </label>
          );
        })}
      </div>

      <div className="buttons">
        <button onClick={handelLeft}> ⬅️</button>
        <button onClick={handelRight}> ➡️</button>
      </div>
      <div className="box-2">
        {transition.map((obj) => {
          return (
            <label
              key={obj.id}
              htmlFor=""
              onClick={() => {
                handelClick2(obj.id);
              }}
            >
              <input type="checkbox" />
              <label htmlFor="">{obj.name}</label>
            </label>
          );
        })}
      </div>
    </div>
  );
}
