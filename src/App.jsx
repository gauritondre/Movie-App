
import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../src/Pages/Home";
import Navbar from './Components/Navbar';
import SearchPage from "./Pages/SearchPage";
import WatchlistPage from "./Pages/WatchlistPage";


function App() {

  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />

      </Routes>
    </Router>
  );
}

export default App
