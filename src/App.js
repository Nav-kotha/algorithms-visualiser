import './App.css';
import { Routes, Route } from "react-router-dom"
import WordSearch from './wordSearch';
import PathFinder from './shortestPath';
import Home from './Home';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path="/bfs" element={ <PathFinder/> } />
        <Route path="/dfs" element={ <WordSearch/> } />
      </Routes>
    </div>
  );
}

export default App;
