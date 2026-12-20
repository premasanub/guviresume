
import React, { useState } from "react";
import "./Resume.css";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaGlobe,
  FaExternalLinkAlt,
  FaPlus,
  FaTrash,
  FaFilePdf,
} from "react-icons/fa";

const PDF_SCALE = 3;

function Resume() {
  // PERSONAL INFORMATION
  const [form, setForm] = useState({
    name: "PREMA K",
    email: "premakumaran15@gmail.com",
    phone: "9360967025",
    location: "Chennai, Tamil Nadu",
    github: "",
    linkedin: "",
    portfolio: "",

    summary:
      "Enthusiastic and detail-oriented MERN Stack Developer with knowledge of modern web technologies and full-stack development. Skilled in building responsive, user-friendly web applications with a passion for problem-solving and developing efficient web solutions.",

    frontend: "HTML, CSS, JavaScript, React.js",
    frameworks: "Tailwind CSS, Bootstrap, Express.js, Mongoose",
    backend: "Node.js, REST API",
    database: "MongoDB, SQL, MySQL",
    tools: "Git, GitHub, VS Code, Postman",
    ai: "AI Agents, Prompt Engineering",

    certificate:
      "IIT-Pravartak Certified Full Stack Development Course With AI Tools",
    certificateLink: "",
  });

  // PROJECT DETAILS
  const [projects, setProjects] = useState([
    {
      name: "Fitness Class Booking Application",
      type: "Full Stack MERN Stack Application",
      description:
        "Developed a fitness class booking application with user and trainer management.\nImplemented class scheduling, online booking, authentication, and payment functionality.\nDeveloped user and trainer dashboards with booking management features.",
      technologies:
        "React.js, Node.js, Express.js, MongoDB, Tailwind CSS",
      liveDemo: "",
      github: "",
    },
    {
      name: "Invoice Builder Application",
      type: "React.js Application",
      description:
        "Developed an invoice management application with create, edit, delete, and preview functionality.\nImplemented automatic calculations and invoice total generation.\nIntegrated PDF download functionality for invoices.",
      technologies:
        "React.js, JavaScript, Tailwind CSS, jsPDF",
      liveDemo: "",
      github: "",
    },
    {
      name: "Kanban Board - Task Management Application",
      type: "React.js Application",
      description:
        "Developed a responsive Kanban-style task management application.\nImplemented task creation, editing, deletion, priority management, tags, and deadlines.\nIntegrated drag-and-drop functionality using dnd-kit to move tasks across To Do, In Progress, and Done columns.\nUsed Context API for global state management and localStorage for persistent task storage.\nDesigned a responsive interface for desktop, tablet, and mobile devices.",
      technologies:
        "React.js, Tailwind CSS, Context API, React Hooks, dnd-kit, localStorage, React Icons, Vite",
      liveDemo: "https://kanban-board-jet-phi.vercel.app/",
      github: "https://github.com/premasanub/Kanban_Board",
    },
  ]);

  // EDUCATION DETAILS
  const [education, setEducation] = useState([
    {
      degree:
        "Bachelor of Engineering - Computer Science and Engineering",
      college: "Sams College of Engineering and Technology",
      year: "2015",
      location: "Chennai, India",
    },
  ]);

  // HANDLE PERSONAL INFORMATION
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // UPDATE PROJECT
  const updateProject = (index, field, value) => {
    setProjects((prev) =>
      prev.map((project, i) =>
        i === index
          ? { ...project, [field]: value }
          : project
      )
    );
  };

  // ADD PROJECT
  const addProject = () => {
    setProjects((prev) => [
      ...prev,
      {
        name: "",
        type: "",
        description: "",
        technologies: "",
        liveDemo: "",
        github: "",
      },
    ]);
  };

  // REMOVE PROJECT
  const removeProject = (index) => {
    setProjects((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // UPDATE EDUCATION
  const updateEducation = (index, field, value) => {
    setEducation((prev) =>
      prev.map((item, i) =>
        i === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  // ADD EDUCATION
  const addEducation = () => {
    setEducation((prev) => [
      ...prev,
      {
        degree: "",
        college: "",
        year: "",
        location: "",
      },
    ]);
  };

  // REMOVE EDUCATION
  const removeEducation = (index) => {
    setEducation((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // FORMAT URL
  const openLink = (url) => {
    if (!url || !url.trim()) return "";

    const value = url.trim();

    if (/^(https?:\/\/|mailto:|tel:)/i.test(value)) {
      return value;
    }

    return `https://${value}`;
  };

  // REUSABLE INPUT
  const InputField = ({ label, name }) => (
    <div className="form-group">
      <label>{label}</label>

      <input
        type="text"
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={`Enter ${label}`}
      />
    </div>
  );

  // REUSABLE TEXTAREA
  const TextField = ({ label, name }) => (
    <div className="form-group">
      <label>{label}</label>

      <textarea
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={`Enter ${label}`}
        rows="4"
      />
    </div>
  );

  // DOWNLOAD PDF
  const downloadPDF = async () => {
    const resume = document.getElementById("resume-preview");

    if (!resume) {
      alert("Resume preview not found.");
      return;
    }

    try {
      let pdfLinks = [];

      const canvas = await html2canvas(resume, {
        scale: PDF_SCALE,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
        scrollX: 0,
        scrollY: 0,
        windowWidth: 1000,

        onclone: (doc) => {
          const clonedResume =
            doc.getElementById("resume-preview");

          if (!clonedResume) return;

          // Resume dimensions
          clonedResume.style.width = "850px";
          clonedResume.style.maxWidth = "none";
          clonedResume.style.margin = "0";
          clonedResume.style.padding = "25px";
          clonedResume.style.boxSizing = "border-box";
          clonedResume.style.minHeight = "auto";
          clonedResume.style.height = "auto";
          clonedResume.style.overflow = "visible";

          // Header
          const headerTitle =
            clonedResume.querySelector(".resume-header h1");

          if (headerTitle) {
            headerTitle.style.fontSize = "30px";
          }

          // Paragraph font size
          clonedResume.querySelectorAll("p").forEach((el) => {
            el.style.fontSize = "17px";
            el.style.lineHeight = "1.4";
          });

          // Section headings
          clonedResume
            .querySelectorAll(".resume-section h2")
            .forEach((el) => {
              el.style.fontSize = "19px";
              el.style.marginBottom = "7px";
              el.style.paddingBottom = "4px";
            });

          // Project headings
          clonedResume
            .querySelectorAll(".project-item h3")
            .forEach((el) => {
              el.style.fontSize = "20px";
              el.style.marginBottom = "6px";
            });

          // Bullet points
          clonedResume
            .querySelectorAll(".project-description")
            .forEach((ul) => {
              ul.style.display = "block";
              ul.style.listStyle = "none";
              ul.style.paddingLeft = "0";
              ul.style.margin = "6px 0";
            });

          clonedResume
            .querySelectorAll(".project-description li")
            .forEach((li) => {
              li.style.display = "block";
              li.style.listStyle = "none";
              li.style.fontSize = "17px";
              li.style.lineHeight = "1.4";
              li.style.marginBottom = "3px";
              li.style.paddingLeft = "18px";
              li.style.position = "relative";

              const bullet = doc.createElement("span");

              bullet.textContent = "•";
              bullet.style.position = "absolute";
              bullet.style.left = "0";
              bullet.style.top = "0";
              bullet.style.fontSize = "17px";
              bullet.style.color = "#334155";

              li.insertBefore(bullet, li.firstChild);
            });

          // Technologies
          clonedResume
            .querySelectorAll(".project-technologies")
            .forEach((el) => {
              el.style.fontSize = "14px";
              el.style.lineHeight = "1.4";
            });

          // Section spacing
          clonedResume
            .querySelectorAll(".resume-section")
            .forEach((el) => {
              el.style.marginBottom = "12px";
            });

          clonedResume
            .querySelectorAll(".project-item")
            .forEach((el) => {
              el.style.marginBottom = "12px";
            });

          // Header spacing
          const header =
            clonedResume.querySelector(".resume-header");

          if (header) {
            header.style.paddingBottom = "10px";
            header.style.marginBottom = "12px";
          }

          // Collect clickable links
          const resumeRect =
            clonedResume.getBoundingClientRect();

          pdfLinks = Array.from(
            clonedResume.querySelectorAll("a[href]")
          )
            .map((link) => {
              const rect = link.getBoundingClientRect();

              return {
                url: link.href,
                x: rect.left - resumeRect.left,
                y: rect.top - resumeRect.top,
                width: rect.width,
                height: rect.height,
              };
            })
            .filter(
              (link) =>
                link.url &&
                link.url !== "#" &&
                link.width > 0 &&
                link.height > 0
            );
        },
      });

      // PDF page dimensions
      const pageWidth = 210;
      const margin = 5;

      const imageWidth = pageWidth - margin * 2;

      // Calculate image height without shrinking
      const imageHeight =
        (canvas.height / canvas.width) * imageWidth;

      // Custom page height for complete resume
      const pageHeight = imageHeight + margin * 2;

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [pageWidth, pageHeight],
      });

      // Add resume image
      pdf.addImage(
        canvas.toDataURL("image/png"),
        "PNG",
        margin,
        margin,
        imageWidth,
        imageHeight
      );

      // Add clickable link areas
      const cssCanvasWidth = canvas.width / PDF_SCALE;
      const ratio = imageWidth / cssCanvasWidth;

      pdfLinks.forEach((link) => {
        pdf.link(
          margin + link.x * ratio,
          margin + link.y * ratio,
          link.width * ratio,
          link.height * ratio,
          {
            url: link.url,
          }
        );
      });

      // Save PDF
      const fileName = (form.name || "My_Resume")
        .trim()
        .replace(/\s+/g, "_");

      pdf.save(`${fileName}_Resume.pdf`);

    } catch (error) {
      console.error("PDF download failed:", error);
      alert("PDF download failed. Please try again.");
    }
  };

  return (
    <div className="builder-container">

      {/* LEFT SIDE FORM */}
      <div className="form-container">

        <h1>Resume Builder</h1>

        <p className="form-subtitle">
          Enter your details to create your professional resume.
        </p>

        {/* PERSONAL INFORMATION */}
        <h2>Personal Information</h2>

        <InputField label="Full Name" name="name" />
        <InputField label="Email Address" name="email" />
        <InputField label="Phone Number" name="phone" />
        <InputField label="Location" name="location" />
        <InputField label="GitHub URL" name="github" />
        <InputField label="LinkedIn URL" name="linkedin" />
        <InputField label="Portfolio URL" name="portfolio" />

        {/* PROFESSIONAL SUMMARY */}
        <h2>Professional Summary</h2>

        <TextField
          label="Professional Summary"
          name="summary"
        />

        {/* SKILLS */}
        <h2>Skill Set</h2>

        <InputField label="Frontend" name="frontend" />

        <InputField
          label="Frameworks & Libraries"
          name="frameworks"
        />

        <InputField label="Backend" name="backend" />
        <InputField label="Database" name="database" />
        <InputField label="Tools" name="tools" />

        <InputField
          label="AI Tools & Technologies"
          name="ai"
        />

        {/* PROJECTS */}
        <h2>Projects</h2>

        {projects.map((project, index) => (
          <div className="dynamic-card" key={index}>

            <div className="dynamic-heading">
              <h3>Project {index + 1}</h3>

              <button
                type="button"
                className="remove-btn"
                onClick={() => removeProject(index)}
                title="Remove project"
              >
                <FaTrash />
              </button>
            </div>

            <div className="form-group">
              <label>Project Name</label>

              <input
                value={project.name}
                onChange={(e) =>
                  updateProject(index, "name", e.target.value)
                }
                placeholder="Enter project name"
              />
            </div>

            <div className="form-group">
              <label>Project Type</label>

              <input
                value={project.type}
                onChange={(e) =>
                  updateProject(index, "type", e.target.value)
                }
                placeholder="Enter project type"
              />
            </div>

            <div className="form-group">
              <label>Project Description</label>

              <textarea
                rows="6"
                value={project.description}
                onChange={(e) =>
                  updateProject(index, "description", e.target.value)
                }
                placeholder="Enter each description point on a new line"
              />
            </div>

            <div className="form-group">
              <label>Technologies Used</label>

              <textarea
                rows="2"
                value={project.technologies}
                onChange={(e) =>
                  updateProject(index, "technologies", e.target.value)
                }
                placeholder="Enter technologies"
              />
            </div>

            <div className="form-group">
              <label>Live Demo URL</label>

              <input
                value={project.liveDemo}
                onChange={(e) =>
                  updateProject(index, "liveDemo", e.target.value)
                }
                placeholder="Enter live demo URL"
              />
            </div>

            <div className="form-group">
              <label>GitHub Repository URL</label>

              <input
                value={project.github}
                onChange={(e) =>
                  updateProject(index, "github", e.target.value)
                }
                placeholder="Enter GitHub URL"
              />
            </div>

          </div>
        ))}

        <button
          type="button"
          className="add-btn"
          onClick={addProject}
        >
          <FaPlus /> Add Project
        </button>

        {/* EDUCATION */}
        <h2>Education</h2>

        {education.map((item, index) => (
          <div className="dynamic-card" key={index}>

            <div className="dynamic-heading">
              <h3>Education {index + 1}</h3>

              <button
                type="button"
                className="remove-btn"
                onClick={() => removeEducation(index)}
                title="Remove education"
              >
                <FaTrash />
              </button>
            </div>

            {[
              ["degree", "Degree"],
              ["college", "College Name"],
              ["year", "Graduation Year"],
              ["location", "Location"],
            ].map(([field, label]) => (
              <div className="form-group" key={field}>
                <label>{label}</label>

                <input
                  value={item[field]}
                  onChange={(e) =>
                    updateEducation(
                      index,
                      field,
                      e.target.value
                    )
                  }
                  placeholder={`Enter ${label}`}
                />
              </div>
            ))}

          </div>
        ))}

        <button
          type="button"
          className="add-btn"
          onClick={addEducation}
        >
          <FaPlus /> Add Education
        </button>

        {/* CERTIFICATIONS */}
        <h2>Certifications</h2>

        <InputField
          label="Certificate Name"
          name="certificate"
        />

        <InputField
          label="Certificate Link"
          name="certificateLink"
        />

      </div>

      {/* RIGHT SIDE PREVIEW */}
      <div className="preview-container">

        <div className="preview-top">
          <h2>Live Resume Preview</h2>

          <button
            type="button"
            onClick={downloadPDF}
          >
            <FaFilePdf /> Download PDF
          </button>
        </div>

        <div className="resume-page" id="resume-preview">

          {/* HEADER */}
          <header className="resume-header">

            <h1>{form.name || "YOUR NAME"}</h1>

            <div className="contact-grid">

              {form.email && (
                <a href={`mailto:${form.email}`}>
                  <FaEnvelope /> {form.email}
                </a>
              )}

              {form.phone && (
                <a href={`tel:${form.phone}`}>
                  <FaPhone /> {form.phone}
                </a>
              )}

              {form.location && (
                <span>
                  <FaMapMarkerAlt /> {form.location}
                </span>
              )}

              {form.github && (
                <a
                  href={openLink(form.github)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> GitHub
                </a>
              )}

              {form.linkedin && (
                <a
                  href={openLink(form.linkedin)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin /> LinkedIn
                </a>
              )}

              {form.portfolio && (
                <a
                  href={openLink(form.portfolio)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGlobe /> Portfolio
                </a>
              )}

            </div>
          </header>

          {/* PROFESSIONAL SUMMARY */}
          {form.summary && (
            <section className="resume-section">
              <h2>Professional Summary</h2>
              <p>{form.summary}</p>
            </section>
          )}

          {/* SKILLS */}
          <section className="resume-section">

            <h2>Skill Set</h2>

            <div className="preview-skills">

              {[
                ["Frontend", form.frontend],
                ["Frameworks & Libraries", form.frameworks],
                ["Backend", form.backend],
                ["Database", form.database],
                ["Tools", form.tools],
                ["AI Tools & Technologies", form.ai],
              ].map(([label, value]) =>
                value && (
                  <p key={label}>
                    <strong>{label}:</strong> {value}
                  </p>
                )
              )}

            </div>
          </section>

          {/* PROJECTS */}
          {projects.some((project) => project.name.trim()) && (
            <section className="resume-section">

              <h2>Projects</h2>

              {projects.map((project, index) =>
                project.name.trim() && (
                  <div className="project-item" key={index}>

                    <h3>
                      {project.name}

                      {project.liveDemo && (
                        <a
                          className="project-link"
                          href={openLink(project.liveDemo)}
                          target="_blank"
                          rel="noreferrer"
                          title="Open live demo"
                        >
                          <FaExternalLinkAlt />
                        </a>
                      )}

                      {project.github && (
                        <a
                          className="project-link"
                          href={openLink(project.github)}
                          target="_blank"
                          rel="noreferrer"
                          title="Open GitHub repository"
                        >
                          <FaGithub />
                        </a>
                      )}
                    </h3>

                    {project.type && (
                      <p className="project-type">
                        <em>{project.type}</em>
                      </p>
                    )}

                    {project.description && (
                      <ul className="project-description">
                        {project.description
                          .split("\n")
                          .filter((line) => line.trim())
                          .map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                      </ul>
                    )}

                    {project.technologies && (
                      <p className="project-technologies">
                        <strong>Technologies:</strong>{" "}
                        {project.technologies}
                      </p>
                    )}

                  </div>
                )
              )}

            </section>
          )}

          {/* EDUCATION */}
          {education.some(
            (item) => item.degree || item.college
          ) && (
            <section className="resume-section">

              <h2>Education</h2>

              {education.map((item, index) =>
                (item.degree || item.college) && (
                  <div className="education-item" key={index}>

                    <div>
                      <strong>{item.year}</strong>
                      <p>{item.location}</p>
                    </div>

                    <div>
                      <h3>{item.degree}</h3>

                      <p className="project-type">
                        {item.college}
                      </p>
                    </div>

                  </div>
                )
              )}

            </section>
          )}

          {/* CERTIFICATIONS */}
          {form.certificate && (
            <section className="resume-section">

              <h2>Certifications</h2>

              <div className="certificate-row">

                <span>{form.certificate}</span>

                {form.certificateLink.trim() && (
                  <a
                    href={openLink(form.certificateLink)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-link"
                    title="View Certificate"
                  >
                    <FaExternalLinkAlt />
                  </a>
                )}

              </div>

            </section>
          )}

        </div>
      </div>
    </div>
  );
}

export default Resume;

