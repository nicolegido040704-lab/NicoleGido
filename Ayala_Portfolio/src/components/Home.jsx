import Nicole from '../assets/nicole.jpg'


export default function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <div className="home-text">
          <p>Hi I am</p>
          <h1>Nicole</h1>
          <p className="description">
            <strong>BS Information Technology | Current: 2nd Year | Owner of Ayala malls (jk)</strong>
          </p>
          <p className="wanna">Wanna learn more about me?</p>
          <a href="#about" className="btn">
            Click here
          </a>
        </div>

        <div className="photo-frame">
          <img src={Nicole} alt="Nicole Ayala Malls" />
          <span>Your photo here</span>
        </div>
      </div>
    </section>
  );
}