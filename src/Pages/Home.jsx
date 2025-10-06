import { useEffect, useState } from "react";
import {getPopularMovies} from "../api/movieService";
import MovieList from "../Components/MovieList";


function Home(){
    const [movies, setMovie] = useState([]);
    // const [loading, setLoading] = useState(true);
    
    useEffect(()=>{  
      const fetchPopular = async () => {
      try {
        const data = await getPopularMovies(3); 
        console.log(data);
        const uniqueMovies = Array.from(new Map(data.map(m => [m.id, m])).values());

        setMovie(uniqueMovies);
      } catch (err) {
        console.error("Failed to fetch popular movies:", err);
      } 
    };
    fetchPopular();
    },[])

    return(
        <div>
          <MovieList movies={movies}/>

        </div>
    )
}


export default Home;