import React from "react";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { faBookmark } from "@fortawesome/free-solid-svg-icons";
import img from '../assets/logo.png';
import axios from "axios";


function Navbar(){

    const [searchTerm, setSearchTerm] = useState("");
    const [ suggestions, setSuggestions ] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
    if (searchTerm.trim().length > 0) {
      const fetchMovies = async () => {
        try {
          const res = await axios.get(
            `https://api.themoviedb.org/3/search/movie?api_key=a6b7729fb2f000e41083ec08da894ac2&query=${searchTerm}`
          );
          setSuggestions(res.data.results.slice(0, 5)); 
        } catch (err) {
          console.error(err);
        }
      };
      fetchMovies();
    } else {
      setSuggestions([]); 
    }
  }, [searchTerm]);

    const handleSearch = (e) => {
        e.preventDefault(); 
        if (searchTerm.trim()) {
        navigate(`/search?query=${searchTerm}`);
        // setSearchTerm(""); 
        setSuggestions([]);
        }
    };

    const handleSelect = (title) => {
        navigate(`/search?query=${title}`);
        setSearchTerm("");
        setSuggestions([]);
    }

    return (
        <nav className="bg-gray-700 p-4  text-white flex gap-4">

            <div className="ml-8 ">
                <img className="h-18 w-18 ml-12" src={ img } alt="logo"/>
            </div>
            <h1 className=" font-bold flex items-center text-3xl text-amber-200">  Movie House </h1>

            <div className="relative">
                <form onSubmit={handleSearch} className="flex items-center">

                    <div className="m-5 ml-10">
                        <button type="submit"
                            className="bg-white h-9  text-gray-900 font-bold px-3 rounded-l-lg hover:cursor-pointer hover:bg-amber-400">
                                <FontAwesomeIcon icon={faSearch} />
                        </button>
                        <input type="text" placeholder="Search movies..."
                            value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                            className="p-1.5 rounded-r-lg text-gray-900 bg-amber-50 w-80 focus:outline-none"/>

                    </div>
                
            </form>

            {suggestions.length > 0 && (
                <ul className="absolute bg-white text-gray-900 mt-1 w-full rounded shadow-lg z-50 max-h-60 overflow-y-auto">
                    {suggestions.map((movie) => (
                    <li
                        key={movie.id}
                        onClick={() => handleSelect(movie.title)}
                        className="p-2 hover:bg-gray-200 cursor-pointer"
                    >
                        {movie.title}
                    </li>
                    ))}
                </ul>
                )}

            </div>

            

            <div className="m-6 ml-110 flex items-center gap-6">
                <Link to="/watchlist" className="  font-bold  hover:text-amber-200"> 
                <FontAwesomeIcon icon={faBookmark} />
                 Watchlist </Link>
                <Link to="/login" className="text-gray-700 font-bold rounded-lg pl-3 pr-3 p-0.5   bg-amber-100 hover:bg-amber-200 "> 
                Login </Link>
            </div>
            

        </nav>
  );

}

export default Navbar;