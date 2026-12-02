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

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Light translucent version of a #rrggbb theme color, for card backgrounds.
const tint = (hex) =>
  /^#[0-9a-f]{6}$/i.test(hex) ? `${hex}33` : "transparent";

// A section's `paragraphs` can mix plain strings (paragraphs) with blocks:
//   { type: "subheading", text }
//   { type: "list", items: [...] }
//   { type: "table", headers: [...], rows: [[...], ...] }
//   { type: "image", src, caption }   (file in src/assets/images/projects/)
function renderBlock(block, i, theme) {
  if (typeof block === "string") {
    return (
      <p key={i} style={{ color: theme.text }}>
        {block}
      </p>
    );
  }
  switch (block.type) {
    case "subheading":
      return (
        <h3 key={i} style={{ color: theme.text }}>
          {block.text}
        </h3>
      );
    case "list":
      // Rendered as a grid of cards. "Title: details" items get a bold title.
      return (
        <ul key={i} className="project-list" style={{ color: theme.text }}>
          {block.items.map((item, j) => {
            const split = item.indexOf(": ");
            const hasTitle = split > 0 && split < 45;
            return (
              <li
                key={j}
                style={{
                  borderColor: theme.imageHighlight,
                  backgroundColor: tint(theme.highlight),
                }}
              >
                {hasTitle ? (
                  <>
                    <strong>{item.slice(0, split)}</strong>
                    <span>
                      {item.charAt(split + 2).toUpperCase() +
                        item.slice(split + 3)}
                    </span>
                  </>
                ) : (
                  item
                )}
              </li>
            );
          })}
        </ul>
      );
    case "table":
      return (
        <div key={i} className="project-table-wrap">
          <table className="project-table" style={{ color: theme.text }}>
            <thead>
              <tr>
                {block.headers.map((h) => (
                  <th
                    key={h}
                    style={{
                      backgroundColor: theme.imageHighlight,
                      color: theme.body,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} style={{ borderColor: theme.highlight }}>
                  {row.map((cell, c) => (
                    <td key={c}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image": {
      const url = projectImage(block.src);
      if (!url) return null;
      return (
        <figure key={i} className="project-figure">
          <a href={url} target="_blank" rel="noopener noreferrer">
            <img src={url} alt={block.caption || ""} />
          </a>
          {block.caption && (
            <figcaption style={{ color: theme.secondaryText }}>
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    }
    default:
      return null;
  }
}

class ProjectDetail extends Component {
  render() {
    const theme = this.props.theme;
    const id = this.props.match.params.id;
    const project = featuredProjects.find((p) => p.id === id);
    if (!project) return <Error404 theme={theme} />;

    // `video` is either a YouTube embed URL or a filename in the projects folder.
    const isEmbed = project.video && /^https?:\/\//.test(project.video);
    const localVideo =
      project.video && !isEmbed ? projectImage(project.video) : null;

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
                style={{
                  backgroundColor: theme.imageHighlight,
                  color: theme.body,
                }}
              >
                {project.badge}
              </span>
            )}
            <h1 className="page-title" style={{ color: theme.text }}>
              {project.title}
            </h1>
            <p
              className="project-summary"
              style={{ color: theme.secondaryText }}
            >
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
                      style={{
                        backgroundColor: theme.highlight,
                        color: theme.text,
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="project-layout">
            <nav className="project-toc" aria-label="Sections">
              <span style={{ color: theme.secondaryText }}>On this page</span>
              {[
                ...project.sections.map((s) => s.heading),
                ...(gallery.length > 0 ? ["Gallery"] : []),
                ...(isEmbed || localVideo ? ["Video"] : []),
              ].map((heading) => (
                <a
                  key={heading}
                  href={`#${slug(heading)}`}
                  style={{
                    color: theme.text,
                    borderColor: theme.imageHighlight,
                  }}
                >
                  {heading}
                </a>
              ))}
            </nav>
            <div className="project-content">
              {project.sections.map((section) => (
                <Fade
                  bottom
                  duration={1200}
                  distance="30px"
                  key={section.heading}
                >
                  <section
                    className="project-section"
                    id={slug(section.heading)}
                  >
                    <h2
                      style={{
                        color: theme.text,
                        borderColor: theme.imageHighlight,
                      }}
                    >
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((block, i) =>
                      renderBlock(block, i, theme)
                    )}
                  </section>
                </Fade>
              ))}

              {gallery.length > 0 && (
                <section className="project-section" id="gallery">
                  <h2
                    style={{
                      color: theme.text,
                      borderColor: theme.imageHighlight,
                    }}
                  >
                    Gallery
                  </h2>
                  <div className="project-gallery">
                    {gallery.map((img) => (
                      <figure
                        key={img.src}
                        className={
                          img.wide ? "project-gallery-wide" : undefined
                        }
                      >
                        {/\.(mp4|webm|mov)$/i.test(img.src) ? (
                          <video
                            src={img.url}
                            controls
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            aria-label={img.caption || project.title}
                          />
                        ) : (
                          <a
                            href={img.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={img.url}
                              alt={img.caption || project.title}
                            />
                          </a>
                        )}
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

              {(isEmbed || localVideo) && (
                <section className="project-section" id="video">
                  <h2
                    style={{
                      color: theme.text,
                      borderColor: theme.imageHighlight,
                    }}
                  >
                    Video
                  </h2>
                  {isEmbed ? (
                    <div className="project-video">
                      <iframe
                        src={project.video}
                        title={`${project.title} video`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <video
                      className="project-video-local"
                      src={localVideo}
                      controls
                      playsInline
                    />
                  )}
                  {project.videoCaption && (
                    <p
                      className="project-video-caption"
                      style={{ color: theme.secondaryText }}
                    >
                      {project.videoCaption}
                    </p>
                  )}
                </section>
              )}
            </div>
          </div>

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
