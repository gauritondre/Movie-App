import React from "react";
import MovieCard from '../Components/MovieCard';

function MovieList({movies}){

    if(!movies || movies.length === 0 )
             return <p> Movie not found.</p>

    return(
        
        <div className="grid grid-cols-1 lg-h-1000  lg:grid-cols-6 m-25 mt-30 gap-8  ">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    )

}

export default MovieList;