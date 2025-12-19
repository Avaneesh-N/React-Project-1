import Hero from "./Hero";
import { Link } from "react-router-dom";

const Home = ({ movies }) => {
  return (
    <>
      <Hero text="Welcome to CineScope" />

      <div className="container">
        <h3 className="my-4">Top Rated Movies</h3>
        <div className="row">
          {movies && movies.map(movie => {
            const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
            const detailUrl = `/movies/${movie.id}`;

            return (
              <div className="col-lg-3 col-md-4 col-sm-6 my-3" key={movie.id}>
                <div className="card h-100">
                  <img
                    src={posterUrl}
                    className="card-img-top"
                    alt={movie.original_title}
                  />
                  <div className="card-body">
                    <h5 className="card-title">
                      {movie.original_title}
                    </h5>
                    <Link to={detailUrl} className="btn btn-primary">
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Home;
