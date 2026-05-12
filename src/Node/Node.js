import React from "react";
import "./Node.css";
import SportsScoreIcon from '@mui/icons-material/SportsScore';
import StarIcon from '@mui/icons-material/Star';
import { PiWallFill } from "react-icons/pi";
import { IconContext } from "react-icons";

const Node = ({
  row,
  col,
  isFinish,
  isStart,
  isWall
}) => {
  const extraClassName = isFinish
    ? "-finish"
    : isStart
    ? "-start"
    : isWall
    ? "-wall"
    : "";
  
  const val = isFinish
    ? <SportsScoreIcon style= {{fontSize: "3rem"}} />
    : isStart
    ? <StarIcon style= {{fontSize: "3rem"}} />
    : isWall
    ? <IconContext.Provider value={{ style: { fontSize: "3rem" } }}><PiWallFill /></IconContext.Provider>
    : "";

  return (
    <div
        id={`node-${row}-${col}`}
        className={`node${extraClassName} `}
    >
      {val}
    </div>
  );
};

export default Node;
