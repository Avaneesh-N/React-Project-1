const Hero=({text,backdrop}) => {
    return(
        <header className="bg-dark text-white p-5 hero-container">
            <h5 className="hero-text">{text}</h5>
            <div className="hero-backdrop" style={{backgroundImage: `url(${backdrop})`}}></div>
        </header>
    )
}


export default Hero;