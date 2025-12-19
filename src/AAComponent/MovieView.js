import { useState,useEffect } from "react";
import Hero from "./Hero";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";


const MovieView= () => {
    const location= useLocation();
    const searchText = location.state?.searchText;
    const { id } = useParams(); 
    const [movieDetails,setMovieDetails] = useState({})
    const [isLoading,setIsLoading] = useState(true)
    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=9b431a71e6ec1e3a1dd50c53866ebe52&language=en-US`)
            .then(Response => Response.json())
            .then( data => {
                setMovieDetails(data)
                setIsLoading(false)
            })
    },[id])
    const renderMovieDetails = () => {
        if (isLoading){
            return(
                <Hero text="Loading..." />
            );
        }
        if (movieDetails){
            const posterUrl=`https://image.tmdb.org/t/p/w500/${movieDetails.poster_path}`
            const heroText=`Search for: ${searchText}`
            const backdropUrl=`https://image.tmdb.org/t/p/original/${movieDetails.backdrop_path}`
            return(
                <>
                    <Hero text={heroText} backdrop={backdropUrl} />
                    <div className="container">
                        <div className="row">
                            <div className="col-md-3">
                                <img src={posterUrl} alt="poster" className="img-fluid rounded shadow left-col-image"/>
                            </div>
                            <div className="col-md-9 movie-text">
                                <h2>{movieDetails.original_title}</h2>
                                <p className="overview-text"> 
                                    {movieDetails.overview} <br/><br/> 
                                    <span className="detail-line">
                                        <strong>Tagline:</strong> {movieDetails.tagline}
                                    </span>

                                    <span className="detail-line">
                                        <strong>Status:</strong> {movieDetails.status}
                                    </span>

                                    <span className="detail-line">
                                        <strong>Release Date:</strong> {movieDetails.release_date}
                                    </span>

                                    <span className="detail-line">
                                        <strong>Language:</strong> {movieDetails.original_language}
                                    </span>

                                    <span className="detail-line">
                                        <strong>Budget:</strong> {movieDetails.budget}
                                    </span>

                                    <span className="detail-line">
                                        <strong>Runtime:</strong> {movieDetails.runtime} mins
                                    </span>
                                </p>
                            </div> 
                        </div>
                    </div>
                </>
            );
        }
    }
    return renderMovieDetails();
}

export default MovieView;
