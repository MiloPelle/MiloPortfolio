import React, { Component } from "react";
import "./Certifications.css";
import { Fade } from "react-reveal";
import { certifications } from "../../portfolio";
import CertificationCard from "../../components/certificationCard/CertificationCard";

class Certifications extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="main" id="certs">
        <div className="certs-header-div">
          <Fade bottom duration={2000} distance="20px">
            <h1 className="certs-header" style={{ color: theme.text }}>
              Certifications
            </h1>
          </Fade>
        </div>
        <div className="certs-body-div">
          {certifications.certifications.length > 0 ? (
            certifications.certifications.map((cert) => {
              return <CertificationCard certificate={cert} theme={theme} />;
            })
          ) : (
            <Fade bottom duration={2000} distance="20px">
              <p
                className="certs-placeholder"
                style={{ color: theme.secondaryText }}
              >
                More certifications coming soon!
              </p>
            </Fade>
          )}
        </div>
      </div>
    );
  }
}

export default Certifications;
