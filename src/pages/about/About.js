import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import Button from "../../components/button/Button";
import { Fade } from "react-reveal";
import { aboutMe } from "../../portfolio.js";
import "./About.css";

class About extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="about-main">
        <Header theme={theme} />
        <div className="about-body">
          <Fade bottom duration={1500} distance="40px">
            <h1 className="page-title" style={{ color: theme.text }}>
              {aboutMe.title}
            </h1>
            <h3
              className="page-subtitle"
              style={{ color: theme.secondaryText }}
            >
              {aboutMe.subtitle}
            </h3>
          </Fade>

          <Fade bottom duration={1500} distance="40px">
            <div className="about-intro">
              {aboutMe.profile_image_path && (
                <img
                  className="about-photo"
                  src={require(`../../assets/images/${aboutMe.profile_image_path}`)}
                  alt="Milo Pelletier"
                  style={{ borderColor: theme.imageHighlight }}
                />
              )}
              <div className="about-intro-text">
                {aboutMe.pitch && (
                  <blockquote
                    className="about-pitch"
                    style={{
                      color: theme.text,
                      borderLeftColor: theme.imageHighlight,
                      backgroundColor: theme.highlight + "55",
                    }}
                  >
                    {aboutMe.pitch}
                  </blockquote>
                )}
                <ul className="about-facts">
                  {aboutMe.quickFacts.map((fact) => (
                    <li
                      key={fact.label}
                      style={{
                        color: theme.text,
                        borderColor: theme.imageHighlight,
                        backgroundColor: theme.highlight + "33",
                      }}
                    >
                      <span
                        className="about-fact-label"
                        style={{ color: theme.secondaryText }}
                      >
                        {fact.label}
                      </span>
                      <strong>{fact.value}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Fade>

          <div className="about-story">
            {aboutMe.story.map((paragraph, i) => (
              <Fade bottom duration={1500} distance="30px" key={i}>
                <p style={{ color: theme.text }}>{paragraph}</p>
              </Fade>
            ))}
          </div>

          <div className="page-buttons">
            <Button text="Career Goals" href="/goals" theme={theme} />
            <Button text="View Resume" href="/resume" theme={theme} />
            <Button text="See My Projects" href="/projects" theme={theme} />
          </div>
        </div>
        <Footer theme={theme} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default About;
