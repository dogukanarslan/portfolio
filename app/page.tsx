import { GitHub, Linkedin } from "react-feather";
import data from "./data.json";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Projects } from "./components/Projects";

export default function Home() {
  return (
    <>
      <div className="hero">
        <h1 className="page-title">{data.name}</h1>
        <h2 className="page-subtitle">{data.role}</h2>
        <p className="lead">
          {data.about}
        </p>
      </div>

      <ul className="socials">
        <li>
          <a
            href={data.socials.github_url}
            target="_blank"
            className="social-link"
            aria-label="GitHub"
          >
            <GitHub />
          </a>
        </li>
        <li>
          <a
            href={data.socials.linkedin_url}
            target="_blank"
            className="social-link"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
        </li>
      </ul>
      <div className="stack-6">
        <Experience experience={data.experience} />
        <Education education={data.education} />
        <Projects projects={data.projects} />
      </div>
    </>
  );
}
