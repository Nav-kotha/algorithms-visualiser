import React from "react";

import "./Cell.css";

export default function Cell(props){
    const { row, col, val, found } = props;

    const extraClass = found ? "found-cell" : "default-cell";

    return (
      <div id={`cell-${row}-${col}`} className={`ws-cell ${extraClass}`}>
        {val}
      </div>
    );
}
