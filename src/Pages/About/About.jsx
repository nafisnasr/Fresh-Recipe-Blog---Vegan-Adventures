import "./About.css"
function About() {

    return (
        <>
            <header className="about-page">
                <div className="container">
                    <div className="wrapper row">
                        <img
                            src="/about-header.png"
                            alt="Special Recepies"
                            className="about-header"
                        />

                        <div className="title-box">
                            <h1>RESOURCES</h1>
                        </div>
                    </div>
                    <div className="second-row row">
                        <div className="col-lg-6 text-col">
                            <div className="text-box">
                                <h2>About</h2>
                                <p>Hi, I'm Dean Overfelt. I used to be a card-carrying member of the 'Meat Lovers' Club.' Then, I wondered...what if I tried going vegan? For a year? So I did. </p>
                                <p>It’s a mix of recipes, reviews, and a whole lot of 'wait, that's vegan?' moments. I'm hoping to show that eating plant based is not only possible, but delicious and fun. I'm also hoping to learn a thing or two along the way. Feel free to join me, or just laugh at my culinary misfortunes. Either way, welcome!</p>
                            </div>

                        </div>
                        <div className="col-lg-6">
                            <div className="img-box">
                                <img src="/about-img.png"
                                    alt="about page main image"
                                />
                                <img className="eyes eye-1" src="/about-img-eye-1.png" alt="" />
                                <img className="eyes eye-2" src="/about-img-eye-2.png" alt="" />

                                <img className="nose" src="/about-img-center-1.png" alt="" />
                                <img className="lips" src="/about-img-center-2.png" alt="" />

                                <button className="email-btn">Email Me</button>
                            </div>
                        </div>

                    </div>
                </div>
            </header>

        </>
    )
}

export default About