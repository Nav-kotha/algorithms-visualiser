import React from "react";
import { Link } from "react-router-dom";
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';

const BackBar = () => (
  <div style={{backgroundColor: "#212121"}}>
    <Link to="/">
      <span style={{color: "white", paddingLeft: "18px", display: "flex", flexDirection: "row"}}>
        <KeyboardBackspaceIcon style={{fontSize: "2rem", paddingRight: "5px"}}/> 
        <span style={{fontSize: "1.2rem"}}>Back</span>
      </span>
    </Link>
  </div>
);

export default BackBar;
