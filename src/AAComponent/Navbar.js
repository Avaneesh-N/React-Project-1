import { Link, useNavigate } from 'react-router-dom';

const Navbar = (props) => {
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    props.setSearchInput(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    if (!props.searchInput.trim()) return;

    props.setSearchText(props.searchInput);
    navigate('/search');
  };

  return (
    <nav className={`navbar navbar-expand-lg bg-body-tertiary ${props.className}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Movies</Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/About">About Us</Link>
            </li>
          </ul>

          <form className="d-flex" role="search" onSubmit={handleSearchSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search to know more"
              value={props.searchInput}
              onChange={handleInputChange}
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
