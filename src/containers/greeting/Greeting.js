import React from "react";
import "./Greeting.css";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import Button from "../../components/button/Button";
import { greeting } from "../../portfolio";
import { Fade } from "react-reveal";

export default function Greeting(props) {
  const theme = props.theme;
  return (
    <Fade bottom duration={2000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div>
              <h1 className="greeting-text" style={{ color: theme.text }}>
                {greeting.title}
              </h1>
              {greeting.nickname && (
                <h2 className="greeting-nickname" style={{ color: theme.text }}>
                  ( {greeting.nickname} )
                </h2>
              )}
              <p
                className="greeting-text-p subTitle"
                style={{ color: theme.secondaryText }}
              >
                {greeting.subTitle}
              </p>
              <SocialMedia theme={theme} />
              <div className="portfolio-repo-btn-div greeting-buttons">
                <Button text="About Me" href="/about" theme={theme} />
                <Button text="View Resume" href="/resume" theme={theme} />
                <Button
                  text="Featured Projects"
                  href="/projects"
                  theme={theme}
                />
              </div>
            </div>
          </div>
          <div className="greeting-image-div">
            <div
              className="greeting-photo-frame"
              style={{ "--frame-accent": theme.highlight }}
            >
              <img
                className="greeting-photo"
                src={require("../../assets/images/milo_desk.jpg")}
                alt="Milo at his desk with Verilog code, a 3D model of the Tang Nano FPGA board, and a simulation waveform on screen"
                style={{ borderColor: theme.imageHighlight }}
              />
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}
