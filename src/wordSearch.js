import React, {useState, useEffect} from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

import CHARS from "./wordSearch-utils/chars";
import Cell from "./Cell/Cell";
import { randomIntFromInterval } from "./randomIntFromInterval";

import { wordDFS } from "./algorithms/wordDFS";
import BackBar from "./utils/backbar";
import ProblemStatement from "./wordSearch-utils/problemStatement";


const BOARD_SIZE = 9;

export default function WordSearch(){
  const [board, setBoard] = useState({
      grid: [],
      disabled: false,
    })

  useEffect(() => {
    resetArray()
  }, []);

  function clearBoard() {
    for (let i = 0; i < BOARD_SIZE; i++) {
      for (let j = 0; j < BOARD_SIZE; j++) {
        let cell = document.getElementById(`cell-${i}-${j}`);
        cell.className = "ws-cell default-cell";
      }
    }
  }

  function newBoard() {
    clearBoard();
    resetArray();
  }

  function resetArray() {
    const gridBox = document.getElementById("ws-grid");
    gridBox.style.setProperty("--ws-grid-rows", BOARD_SIZE);
    gridBox.style.setProperty("--ws-grid-cols", BOARD_SIZE);

    const array = new Array(BOARD_SIZE);
    for (let i = 0; i < BOARD_SIZE; i++) {
      array[i] = new Array(BOARD_SIZE);
      for (let j = 0; j < BOARD_SIZE; j++) {
        array[i][j] = {
          row: i,
          col: j,
          val: CHARS[randomIntFromInterval(0, CHARS.length - 1)],
          found: false,
          visited: false,
        };
      }
    }

    setBoard(prev => {
      return {
        ...prev,
        grid: array
      }
    })
  }

  function visualiseWordSearch() {
    const word = document.getElementById("word").value.toUpperCase();

    if (!word) {
      alert("Word must be provided");
      return;
    }

    setBoard(prev => {
      return {
        ...prev,
        disabled: true
      }
    })

    const animations = [];
    const { grid } = board;

    wordDFS(grid, word, animations);

    const founds = animations.slice();
    const highlightSection = [];

    for (let k = 0; k < founds.length; k++) {
      let i = founds[k][0],
          j = founds[k][1],
        found = founds[k][3];
      if (found === "found") highlightSection.push([i, j]);
    }

    for (let i = 0; i < animations.length; i++) {
      const [row, col, testing, found] = animations[i];
      const cell = document.getElementById(`cell-${row}-${col}`);
      
      setTimeout(() => {
        if (testing === "testing") {
          cell.classList = "ws-cell testing";
        } else if (found === "found") {
          cell.classList = "ws-cell found-cell";
        } else {
          cell.classList = "ws-cell not-found-cell";
        }
        cell.style.transition = "500ms all";

        if (i === animations.length - 1) {
          setBoard(prev => {
            return {
              ...prev,
              disabled: false
            }
          })

          for (let k = 0; k < highlightSection.length; k++) {
            const [i, j] = highlightSection[k];
            setTimeout(() => {
              document
                .getElementById(`cell-${i}-${j}`)
                .classList.add("ws-popupBlocks");
            }, k * 200);
          }
        }
      }, i * 400);
    }
  }

    const { grid, disabled } = board;
    return (
      <div>
      <BackBar />
        <div style={{display: "flex", flexDirection: "row", justifyContent: "space-between"}}>
              <div style={{width: "45%", marginTop: "110px", marginLeft: "180px"}}>
                <div className="ws-grid" id="ws-grid" style={{height: "650px"}}>
                  {grid.map((ele) => {
                    return ele.map((cell, idx) => {
                      const { row, col, val, found, visited } = cell;
                      return (
                        <Cell
                          key={`${row}-${col}`}
                          row={row}
                          col={col}
                          val={val}
                          visited={visited}
                          found={found}
                        />
                      );
                    });
                  })}
                </div>
              </div>

            <div style={{width: "28%", marginTop: "130px", marginRight: "100px"}}>
              <div className="input-group input-group-lg">
                <div className="input-group-prepend">
                  <span class="input-group-text" id="basic-addon2" style={{fontSize: "1.2rem", borderTopRightRadius: "0", borderBottomRightRadius: "0"}}>Word</span>
                </div>
                <input
                  type="text"
                  id="word"
                  className="form-control"
                  placeholder="Ex. BINOD"
                />
              </div>
              <div style={{marginTop: "30px"}}>
                <button
                  onClick={() => clearBoard()}
                  type="button"
                  disabled={disabled}
                  className="btn btn-danger btn-lg"
                  style={{width: "33%", borderTopRightRadius: "0", borderBottomRightRadius: "0"}}
                >
                  Reset
                </button>
                <button
                  onClick={() => newBoard()}
                  type="button"
                  disabled={disabled}
                  className="btn btn-success btn-lg"
                  style={{width: "34%", borderTopLeftRadius: "0", borderTopRightRadius: "0", borderBottomLeftRadius: "0", borderBottomRightRadius: "0"}}
                >
                  New
                </button>
                <button
                  onClick={() => visualiseWordSearch()}
                  type="button"
                  disabled={disabled}
                  className="btn btn-dark btn-lg"
                  style={{width: "33%", borderTopLeftRadius: "0", borderBottomLeftRadius: "0"}}
                >
                  Search
                </button>
              </div>
              <ProblemStatement />
            </div>
          </div>
        </div>
    )
}