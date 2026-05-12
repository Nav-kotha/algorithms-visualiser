import React from 'react'
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{marginTop: "240px", display: "flex", flexDirection: "column"}}>
      <h1>Algorithms Visualiser</h1>
      <br/>
      <Link to="/bfs"><button className="btn btn-info btn-lg">Shortest Path Finder</button></Link>
      <br />
      <Link to="/dfs"><button className="btn btn-info btn-lg">Word Search Visualiser</button></Link>
    </div>
  )
}

export default Home