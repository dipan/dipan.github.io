import React from "react";
import { Link } from "react-router-dom";
import "./europass-resume.css";

const experience = [
  ["Senior Software Engineer II", "JP Morgan Chase", "21 July 2025 - Present", "Develop and enhance connected commerce, payments, and payroll enrollment applications."],
  ["Senior Software Engineer", "Adti Consultance (PayPal)", "27 November 2024 - 18 July 2025", "Managed risk onboarding and validated newly created accounts across multiple countries."],
  ["Senior Software Engineer III", "Zemoso Technologies", "29 January 2024 - 12 November 2024", "Worked on multiple projects as a full-stack engineer."],
  ["Associate Consultant", "Global Logic (India)", "12 April 2023 - 26 January 2024", "Enhanced advertising technology functionality and monitored production jobs."],
  ["Senior Software Developer", "Accenture (India)", "24 September 2021 - 11 April 2023", "Developed and enhanced upstream and downstream application functionality."],
  ["Software Engineer", "Edifixio (India)", "26 May 2020 - 17 September 2021", "Developed back-end services for an electricity equipment e-commerce website."],
  ["Software Developer", "Global IDs (India)", "5 February 2018 - 22 May 2020", "Developed APIs and improved server performance for a data ecosystem management suite."],
];

const EuropassResume = () => (
  <main className="europass-page">
    <header className="europass-header">
      <div>
        <p className="europass-kicker">Curriculum vitae</p>
        <h1>Dipan Mandal</h1>
        <p className="europass-role">Senior Software Engineer</p>
      </div>
      <Link className="europass-switch" to="/">View classic resume</Link>
    </header>

    <section className="europass-contact" aria-label="Contact information">
      <a href="mailto:mandaldipan01@gmail.com">mandaldipan01@gmail.com</a>
      <span>+91 7278516532</span>
      <span>Bangalore, Karnataka, India</span>
      <a href="https://www.linkedin.com/in/dipan-dev" target="_blank" rel="noreferrer">LinkedIn</a>
      <a href="https://github.com/dipan" target="_blank" rel="noreferrer">GitHub</a>
    </section>

    <div className="europass-content">
      <aside>
        <section>
          <h2>Personal statement</h2>
          <p>Backend-focused software engineer experienced in building maintainable applications with agile teams. Comfortable contributing across the stack and exploring new technologies.</p>
        </section>
        <section>
          <h2>Skills</h2>
          <ul className="skill-list">
            <li>Java and backend development</li>
            <li>Full-stack engineering</li>
            <li>REST API design</li>
            <li>Application modernization</li>
            <li>Agile delivery and production support</li>
          </ul>
        </section>
        <section>
          <h2>Languages</h2>
          <p>English · Bengali · Hindi</p>
        </section>
      </aside>

      <div className="europass-main">
        <section>
          <h2>Work experience</h2>
          {experience.map(([title, company, dates, description]) => (
            <article className="europass-job" key={`${company}-${dates}`}>
              <div className="europass-job-heading">
                <h3>{title}</h3>
                <time>{dates}</time>
              </div>
              <p className="europass-company">{company}</p>
              <p>{description}</p>
            </article>
          ))}
        </section>
        <section>
          <h2>Education and training</h2>
          <article className="europass-job">
            <h3>Bachelor of Technology</h3>
            <p className="europass-company">Computer Science and Engineering</p>
          </article>
        </section>
      </div>
    </div>
  </main>
);

export default EuropassResume;