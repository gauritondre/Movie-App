import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faBookmark as solidBookmark } from "@fortawesome/free-solid-svg-icons";
import { faBookmark as regularBookmark } from "@fortawesome/free-regular-svg-icons";
import { useWatchlist } from "../Context/WatchlistContext";


function MovieCard({movie}){
   const {Watchlist, addToWatchList, removeFromWatchlist } = useWatchlist();

  const isInWatchlist = Watchlist.some((m) => m.id === movie.id);

  const toggleWatchlist = () => {
    if (isInWatchlist) removeFromWatchlist(movie.id);
    else addToWatchList(movie);
  };

    return(
        <div  className="bg-white shadow-2xl rounded-lg overflow-hidden transform transition duration-300 hover:scale-110 hover:shadow-black"> 
            <div>
                {movie.poster_path && (
                <img src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} 
                alt= {movie.title}  className="w-full h-67  object-cover" />
            )}
            </div>
 

            <div className="p-2 mt-3 ">
               
                <div className="grid grid-cols-2 ">
                     <p className="text-gray-800 text-sm  "> 
                    <FontAwesomeIcon icon={faStar} className="text-yellow-500 mr-1"/>
                     { movie.vote_average }</p>

                     
                    <button onClick={toggleWatchlist} 
                    className="ml-14 hover:cursor-pointer">
                    <FontAwesomeIcon icon={isInWatchlist ? solidBookmark : regularBookmark} />
        
                    </button>
                </div>

                <div className="h-10">
                     <h3 className="font-medium  mb-1.5 text-gray-900"> 
                    { movie.title }</h3>
                  
                </div>
               
                 
            </div>
        </div>
        
    )

}

export default MovieCard;