import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import Button from "../../components/button/Button";
import { Fade } from "react-reveal";
import { careerGoals } from "../../portfolio.js";
import "../about/About.css";
import "./CareerGoals.css";

class CareerGoals extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="goals-main">
        <Header theme={theme} />
        <div className="goals-body">
          <Fade bottom duration={1500} distance="40px">
            <h1 className="page-title" style={{ color: theme.text }}>
              {careerGoals.title}
            </h1>
            <h3
              className="page-subtitle"
              style={{ color: theme.secondaryText }}
            >
              {careerGoals.subtitle}
            </h3>
          </Fade>

          <Fade bottom duration={1500} distance="40px">
            <div
              className="goals-vision"
              style={{
                borderColor: theme.imageHighlight,
                backgroundColor: theme.highlight + "55",
              }}
            >
              <h2 style={{ color: theme.text }}>The Long-Term Vision</h2>
              <p style={{ color: theme.text }}>{careerGoals.vision}</p>
            </div>
          </Fade>

          <h2 className="goals-roadmap-title" style={{ color: theme.text }}>
            The Roadmap: Getting From Here to There
          </h2>
          <div
            className="goals-timeline"
            style={{ "--line-color": theme.imageHighlight }}
          >
            {careerGoals.goals.map((goal, i) => (
              <Fade bottom duration={1500} distance="40px" key={goal.term}>
                <div className="goals-stage">
                  <div
                    className="goals-marker"
                    style={{
                      backgroundColor: theme.imageHighlight,
                      color: theme.body,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div
                    className="goals-card"
                    style={{
                      borderColor: theme.imageHighlight,
                      "--card-tint": theme.highlight + "33",
                    }}
                  >
                    <p
                      className="goals-term"
                      style={{ color: theme.secondaryText }}
                    >
                      {goal.term} · {goal.timeframe}
                    </p>
                    <h3 style={{ color: theme.text }}>{goal.title}</h3>
                    <ul>
                      {goal.steps.map((step) => (
                        <li key={step} style={{ color: theme.text }}>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Fade>
            ))}
          </div>

          <div className="page-buttons">
            <Button text="About Me" href="/about" theme={theme} />
            <Button text="View Resume" href="/resume" theme={theme} />
          </div>
        </div>
        <Footer theme={theme} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default CareerGoals;
