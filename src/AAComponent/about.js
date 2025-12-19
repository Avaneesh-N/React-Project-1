import Hero from "./Hero";
import logo from "./logo.png";
const About=() => {
    return(
        <>
            <Hero text="About CineScope"/>
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 offset-lg-2 my-5">
                        <p className="lead">
                            Welcome to <strong>CineScope</strong>, a simple and welcoming place for anyone who loves movies. Our goal is to make exploring films easy, enjoyable, and stress-free, without overwhelming you with complicated tools or crowded pages. This website was created for people who just want to browse, discover, and appreciate movies in a clean and straightforward way.
We focus on presenting movie information in a clear and organized layout so you can quickly get a sense of what a film is about.<br /><br /> Whether you’re visiting out of curiosity, looking for inspiration, or just passing time, CineScope offers a calm space to explore different titles at your own pace.
Movies have the power to entertain, comfort, and inspire, and we built this site around that idea. Rather than trying to do everything, we aim to do one thing well: provide an enjoyable place to explore the world of film.
CineScope is still growing, and we’re excited to keep improving as we learn what visitors enjoy most. Thank you for being here and taking part in the journey. We hope this site becomes a small but meaningful part of your movie-watching experience.
                        </p>
                        <img src={logo}  className="about-logo" alt="logo"/>
                    </div>
                </div>
            </div>
            
        </>
    );
}
export default About;