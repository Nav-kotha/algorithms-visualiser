import React, {useState, useEffect} from "react";
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';

//  Importing Node Component to display Node on Grid
import Node from "./Node/Node";

import { bfs } from './algorithms/BFS';
import BackBar from "./utils/backbar";

const BOARD_SIZE = 15;

export default function PathFinder(){
  const [ans, setAns] = useState(0)
  const [walls, setWalls] = useState(0)

  const [startr, setStartr] = useState(0)
  const [startc, setStartc] = useState(0)
  const [finishr, setFinishr] = useState(8)
  const [finishc, setFinishc] = useState(8)

  const [board, setBoard] = useState({
      grid: [],
      disabled: false,
      START_NODE_ROW: 0,
      START_NODE_COL: 0,
      FINISH_NODE_ROW: 8,
      FINISH_NODE_COL: 8
  })

  useEffect(() => {
    setUpGrid()
  }, []);

  const handleChange = (e) => setWalls(e.target.value) 

  //
  function setUpGrid() {
    const gridBox = document.getElementById("grid");
    gridBox.style.setProperty("--p-grid-rows", BOARD_SIZE);
    gridBox.style.setProperty("--p-grid-cols", BOARD_SIZE);

    const grid = new Array(BOARD_SIZE);

    for (let i = 0; i < BOARD_SIZE; i++) {
      grid[i] = new Array(BOARD_SIZE);
      for (let j = 0; j < BOARD_SIZE; j++) {
        grid[i][j] = createNode(i, j, false);  //false - no wall
      }
    }

    setBoard(prev => {
      return {
        ...prev,
        grid: grid
      }
    })
  }

  //
  function clearBoard() {
    const { grid } = board;
    setAns(0);

    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid[0].length; j++) {
        let {row, col, isVisited, isShortest, isDanger} = grid[i][j];
        
        if(isVisited) document.getElementById(`node-${row}-${col}`).classList.remove("node-visited");

        if(isShortest) document.getElementById(`node-${row}-${col}`).classList.remove("node-success");

        if(isDanger) document.getElementById(`node-${row}-${col}`).classList.remove("node-danger");

        grid[i][j] = createNode(i, j, false); 
      }
    }

    setBoard(prev => {
      return {
        ...prev,
        grid: grid
      }
    })
  }

  //
  function createNode(row, col, val) {
    const {START_NODE_ROW, START_NODE_COL, FINISH_NODE_ROW, FINISH_NODE_COL} = board

    return {
      row,
      col,
      isStart: row === START_NODE_ROW && col === START_NODE_COL,
      isFinish: row === FINISH_NODE_ROW && col === FINISH_NODE_COL,
      isVisited: false,
      isShortest: false,
      isDanger: false,
      isWall: val,
      previousNode: null
    };
  }

  //
  function checkNode(row, col, val1, val2) {

    return {
      row,
      col,
      isStart: val1,
      isFinish: val2,
      isVisited: false,
      isShortest: false,
      isDanger: false,
      isWall: false,
      previousNode: null
    };
  }

  //
  function generate(){
    clearBoard()

    if(startr < 0 || startr > 14 || startc < 0 || startc > 14){
      alert('Start position coordinates must be between 0-14')
      return
    }

    if(finishr < 0 || finishr > 14 || finishc < 0 || finishc > 14){
      alert('Finish position coordinates must be between 0-14')
      return
    }

    const indexes = new Set()
    const {START_NODE_ROW, START_NODE_COL, FINISH_NODE_ROW, FINISH_NODE_COL} = board

    grid[START_NODE_ROW][START_NODE_COL] = checkNode(START_NODE_ROW, START_NODE_COL, false, false)
    grid[FINISH_NODE_ROW][FINISH_NODE_COL] = checkNode(FINISH_NODE_ROW, FINISH_NODE_COL, false, false)

    grid[startr][startc] = checkNode(startr, startc, true, false)
    grid[finishr][finishc] = checkNode(finishr, finishc, false, true)

    while(indexes.size !== walls){
      let x = Math.floor(Math.random() * BOARD_SIZE)
      let y = Math.floor(Math.random() * BOARD_SIZE)
  
      if((x !== startr || y !== startc) && (x !== finishr || y !== finishc)) indexes.add({x, y})
    }

    indexes.forEach(({x, y}) => {
      grid[x][y] = createNode(x, y, true);
    })
  
    setBoard(prev => {
      return {
        ...prev,
        grid: grid,
        START_NODE_ROW: startr,
        START_NODE_COL: startc,
        FINISH_NODE_ROW: finishr,
        FINISH_NODE_COL: finishc
      }
    })
  }


  function visualise() {
    setBoard(prev => {
      return {
        ...prev,
        disabled: true
      }
    });

    const { grid, START_NODE_ROW, START_NODE_COL, FINISH_NODE_ROW, FINISH_NODE_COL } = board;
    const startnode = grid[START_NODE_ROW][START_NODE_COL];
    const endnode = grid[FINISH_NODE_ROW][FINISH_NODE_COL];

    const [visitedNodesInOrder, shortestPathNodes] = bfs(grid, startnode, endnode);

    for (let i = 0; i < visitedNodesInOrder.length; i++) {
    const {row, col} = visitedNodesInOrder[i];
    const cell = document.getElementById(`node-${row}-${col}`);
    
    setTimeout(() => {
        cell.classList.add("node-visited");
        cell.style.transition = "200ms all";

        if (i === visitedNodesInOrder.length - 1) {
          setBoard(prev => {
            return {
              ...prev,
              disabled: false
            }
          });
          
          let k = 0;
          if(shortestPathNodes.length > 1){
            for (k = 0; k < shortestPathNodes.length; k++) {
                const {row, col} = shortestPathNodes[k];
                grid[row][col].isShortest = true;
                const node = document.getElementById(`node-${row}-${col}`);

                setTimeout(() => {
                  node.classList.add("node-success")
                }, k * 60);
            }
          }
          else{
            for (let i = 0; i < visitedNodesInOrder.length; i++) {
              const {row, col} = visitedNodesInOrder[i];
              grid[row][col].isDanger = true;
              const cell = document.getElementById(`node-${row}-${col}`);

              cell.classList.add("node-danger");
              cell.style.transition = "200ms all";
            }
          }
          setAns(k);
        }
    }, i * 55);

  }
}

  const { grid, disabled } = board;
  return(
    <div>
      <BackBar />
          <div style={{display: "flex", flexDirection: "row"}}>
            <div style={{width: "70%", marginLeft: "180px", marginRight: "200px"}}>
                <div className="grid" id="grid">
                  {grid.map((ele) => {
                    return ele.map((cell, idx) => {
                      const { row, col, isStart, isFinish, isWall } = cell;
                      return (
                        <Node
                          key={`${row}-${col}`}
                          row={row}
                          col={col}
                          isFinish={isFinish}
                          isStart={isStart}
                          isWall={isWall}
                        />
                      );
                    });
                  })}
                </div>
              </div>

            <div style={{width: "38%", paddingTop: "220px", marginRight: "70px", display: "flex", flexDirection: "column", alignItems: "center"}}>
                <h3 style={{marginBottom: "25px"}}>Enter a number between 0 - 14</h3>
                <div style={{display: "flex", flexDirection: "row"}}>
                  <TextField value={startr} label="Start Row" variant="standard" onChange={(e) => setStartr(Number(e.target.value))} />
                  <TextField value={startc} label="Start Col" variant="standard" onChange={(e) => setStartc(Number(e.target.value))} />
                </div>

                <div style={{display: "flex", flexDirection: "row"}}>
                  <TextField value={finishr} label="Finish Row" variant="standard" onChange={(e) => setFinishr(Number(e.target.value))} />
                  <TextField value={finishc} label="Finish Col" variant="standard" onChange={(e) => setFinishc(Number(e.target.value))} />
                </div> 
                <Box width={350} style={{marginTop: "50px", display: "flex", flexDirection: "row"}}>
                  <Typography id="input-slider" gutterBottom>
                    Set No of Walls
                  </Typography>
                  <Slider style={{marginLeft: "30px"}} aria-label="Set Walls" value={walls} min={0} max={80} valueLabelDisplay="on" onChange={handleChange} />
                </Box>

                <div style={{marginTop: "40px", display: "flex", flexDirection: "row"}}>
                  <button
                    style={{width: "30%"}}
                    variant="contained"
                    onClick={clearBoard}
                    type="button"
                    disabled={disabled}
                    className="btn btn-danger btn-lg"
                  >
                    Reset
                  </button>
                  <button
                    style={{marginLeft: "15px", marginRight: "15px", width: "40%"}}
                    variant="contained"
                    onClick={generate}
                    type="button"
                    disabled={disabled}
                    className="btn btn-success btn-lg"
                  >
                    Generate
                  </button>
                  <button
                    style={{width: "30%"}}
                    variant="contained"
                    onClick={visualise}
                    type="button"
                    disabled={disabled}
                    className="btn btn-dark btn-lg"
                  >
                    Start
                  </button>
                </div>

              <h2 style={{marginTop: "40px"}}>Shortest distance is {ans}</h2>
            </div>
          </div>
      </div>
  )
}

  