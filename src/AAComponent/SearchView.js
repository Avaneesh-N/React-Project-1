import Hero from "./Hero";
import { Link } from 'react-router-dom';
//api key 9b431a71e6ec1e3a1dd50c53866ebe52

const SearchView= ({keyword,searchResults}) => {
    const title=`Search Result for: ${keyword}`;

    const MovieCard = ({movie}) => {
        const posterUrl=`https://image.tmdb.org/t/p/w500${movie.poster_path}`;
        const detailUrl=`/movies/${movie.id}`
        return(
            <> 
                <div className="col-lg-3 col-md-3 col-2 my-4">
                    <div className="card">
                    <img src={posterUrl} className="card-img-top" alt={movie.original_title} />
                        <div className="card-body">
                            <h5 className="card-title">{movie.original_title}</h5>
                            <Link to={detailUrl} state={{searchText: keyword}} className="btn btn-primary">Details</Link>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    const resultsHtml = searchResults.map((obj,i) => {
        return (
            <>
                <MovieCard movie={obj} key={i}/>
            </>
        )
    })

    return(
        <> 
            <Hero text={title} />
            {resultsHtml &&
                <div className="container">
                    <div className="row">
                        {resultsHtml}
                    </div>
                </div>
            }  
        </>
    );
}
export default SearchView;