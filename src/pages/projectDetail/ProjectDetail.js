import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";
import Button from "../../components/button/Button";
import Error404 from "../errors/error404/Error";
import { Fade } from "react-reveal";
import { featuredProjects } from "../../portfolio.js";
import projectImage from "./projectImage";
import "../about/About.css";
import "./ProjectDetail.css";

class ProjectDetail extends Component {
  render() {
    const theme = this.props.theme;
    const id = this.props.match.params.id;
    const project = featuredProjects.find((p) => p.id === id);
    if (!project) return <Error404 theme={theme} />;

    const cover = projectImage(project.cover_image);
    const gallery = project.gallery
      .map((img) => ({ ...img, url: projectImage(img.src) }))
      .filter((img) => img.url);

    const meta = [
      { label: "Course", value: project.course },
      { label: "Date", value: project.date },
      { label: "Team", value: project.team },
      { label: "My Role", value: project.myRole },
    ].filter((m) => m.value);

    return (
      <div className="project-detail-main">
        <Header theme={theme} />
        <article className="project-detail-body">
          <Fade bottom duration={1500} distance="40px">
            {project.badge && (
              <span
                className="project-badge"
                style={{ backgroundColor: theme.imageHighlight, color: theme.body }}
              >
                {project.badge}
              </span>
            )}
            <h1 className="page-title" style={{ color: theme.text }}>
              {project.title}
            </h1>
            <p className="project-summary" style={{ color: theme.secondaryText }}>
              {project.summary}
            </p>
          </Fade>

          {cover && (
            <img
              className="project-cover"
              src={cover}
              alt={`${project.title} cover`}
            />
          )}

          <div
            className="project-meta"
            style={{ borderColor: theme.imageHighlight }}
          >
            {meta.map((m) => (
              <div key={m.label}>
                <span style={{ color: theme.secondaryText }}>{m.label}</span>
                <strong style={{ color: theme.text }}>{m.value}</strong>
              </div>
            ))}
            {project.tools && project.tools.length > 0 && (
              <div className="project-tools">
                <span style={{ color: theme.secondaryText }}>Tools</span>
                <div>
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="project-tool-chip"
                      style={{ backgroundColor: theme.highlight, color: theme.text }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {project.sections.map((section) => (
            <Fade bottom duration={1200} distance="30px" key={section.heading}>
              <section className="project-section">
                <h2 style={{ color: theme.text, borderColor: theme.imageHighlight }}>
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} style={{ color: theme.text }}>
                    {p}
                  </p>
                ))}
              </section>
            </Fade>
          ))}

          {gallery.length > 0 && (
            <section className="project-section">
              <h2 style={{ color: theme.text, borderColor: theme.imageHighlight }}>
                Gallery
              </h2>
              <div className="project-gallery">
                {gallery.map((img) => (
                  <figure key={img.src}>
                    <a href={img.url} target="_blank" rel="noopener noreferrer">
                      <img src={img.url} alt={img.caption || project.title} />
                    </a>
                    {img.caption && (
                      <figcaption style={{ color: theme.secondaryText }}>
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {project.video && (
            <section className="project-section">
              <h2 style={{ color: theme.text, borderColor: theme.imageHighlight }}>
                Video
              </h2>
              <div className="project-video">
                <iframe
                  src={project.video}
                  title={`${project.title} video`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>
          )}

          <div className="page-buttons">
            {project.links &&
              project.links.map((link) => (
                <Button
                  key={link.url}
                  text={link.name}
                  href={link.url}
                  newTab={true}
                  theme={theme}
                />
              ))}
            <Button text="← All Projects" href="/projects" theme={theme} />
          </div>
        </article>
        <Footer theme={theme} />
        <TopButton theme={theme} />
      </div>
    );
  }
}

export default ProjectDetail;
