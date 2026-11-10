import React from "react";
import { Link } from "react-router-dom";
import { Fade } from "react-reveal";
import projectImage from "../../pages/projectDetail/projectImage";
import "./FeaturedProjectCard.css";

export default function FeaturedProjectCard({ project, theme }) {
  const cover = projectImage(project.cover_image);
  return (
    <Fade bottom duration={1500} distance="40px">
      <Link
        to={`/projects/${project.id}`}
        className="featured-card"
        style={{ borderColor: theme.imageHighlight, backgroundColor: theme.body }}
      >
        {cover ? (
          <img className="featured-card-img" src={cover} alt={project.title} />
        ) : (
          <div
            className="featured-card-img featured-card-img-empty"
            style={{ backgroundColor: theme.highlight, color: theme.text }}
          >
            {project.title}
          </div>
        )}
        <div className="featured-card-text">
          {project.badge && (
            <span
              className="featured-card-badge"
              style={{ backgroundColor: theme.imageHighlight, color: theme.body }}
            >
              {project.badge}
            </span>
          )}
          <h3 style={{ color: theme.text }}>{project.title}</h3>
          <p className="featured-card-date" style={{ color: theme.secondaryText }}>
            {[project.course, project.date].filter(Boolean).join(" · ")}
          </p>
          <p style={{ color: theme.text }}>{project.summary}</p>
          <span className="featured-card-more" style={{ color: theme.imageHighlight }}>
            Read the full write-up →
          </span>
        </div>
      </Link>
    </Fade>
  );
}
