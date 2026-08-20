import ParticleText from "../components/ParticleText";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-visual">

        <div className="hero-particle">
          <ParticleText
            text="Ultra"
            particleSize={1.8}
            density={6}
            color="#d8d8d8"
            scatter={260}
            gatherDuration={1600}
            stagger={300}
            pointerRepel={145}
            repelRadius={210}
            idleDrift={1.2}
            glow
          />
        </div>

        <div className="hero-phone">
          <img
            src="/assets/Hero.png"
            alt="Samsung Galaxy Ultra"
          />
        </div>

      </div>

      <div className="hero-content">
        <button className="btn btn-light hero-button">
          Shop Now
        </button>
      </div>

    </section>
  );
};

export default Hero;