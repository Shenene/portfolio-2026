import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

import aboutProfileImage from "../assets/about-profile-img.webp";

import aquaImage from "../assets/projects/aquaplus-card.webp";
import inspectwiseImage from "../assets/projects/inspectwise-card.webp";
import catconnectImage from "../assets/projects/catconnect-card.webp";
import autofillImage from "../assets/projects/autofill-resume-pro-card.webp";
import quakelogImage from "../assets/projects/quakelog-nz-card.webp";
import fixitImage from "../assets/projects/fixit-card.webp";

import ContactForm from "../components/ContactForm";
import ProjectCard from "../components/ProjectCard";

function HomePage() {
  const [showAllProjects, setShowAllProjects] = useState(false);

  return (
    <main>
      {/* Introduction */}
      <section className="bg-cream px-6 md:px-8">
        <div className="mx-auto w-full max-w-360 border-b border-gold pb-10 pt-10 md:pb-11 md:pt-11">
          <h1 className="font-heading text-2xl font-bold leading-tight text-navy md:text-[1.75rem]">Product Engineer | UX/UI Designer | Full-Stack Developer</h1>

          <p className="mt-6 max-w-3xl text-base leading-6 text-charcoal">I design and build digital products, with a focus on solving real business problems through software development, thoughtful UX and well-structured systems.</p>

          <a href="/Shenene-Carstens-Resume.pdf" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center justify-center rounded-md bg-navy px-4 py-2.5 text-sm font-medium text-ivory no-underline transition-colors hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze">
            View Resume
          </a>
        </div>
      </section>

      {/* About Me */}
      <section id="about" aria-labelledby="about-heading" className="bg-cream px-6 md:px-8">
        <div className="mx-auto w-full max-w-360 py-10 md:py-12">
          <h2 id="about-heading" className="font-heading text-lg font-bold uppercase text-bronze-text">
            About Me
          </h2>

          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-start md:gap-12">
            <img src={aboutProfileImage} alt="Shenene Carstens" width={180} loading="lazy" />

            <div className="space-y-5">
              <p>I'm a product-focused UX/UI designer and full-stack developer with strengths in systems design, process improvement and stakeholder collaboration. I completed the NZ Diploma in Web Development & Design through Mission Ready and the Certified Software Engineering Professional qualification through the University of Canterbury in partnership with the Institute of Data.</p>

              <p> I bring over a decade of experience in architecture and construction, including technical leadership and business systems. My work includes designing interfaces and workflows for Mission Ready's Candidate 360 platform, developing full-stack web applications and desktop software, and designing and implementing Power Apps and Power BI solutions supporting six housing delivery teams at Kāinga Ora.</p>

              <p>I enjoy understanding how people, processes and technology connect, and turning complex business and user needs into practical, user-centred digital solutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" aria-labelledby="projects-heading" className="bg-projects-bg px-6 md:px-8">
        <div className="mx-auto w-full max-w-360 py-10 md:py-12">
          <h2 id="projects-heading" className="font-heading text-lg font-bold uppercase text-bronze-text">
            Projects
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <ProjectCard title="AQUA+" description="Full-stack interactive museum application" technologies={["React", "Node.js", "MySQL"]} imageSrc={aquaImage} imageAlt="AQUA+ home screen" />

            <ProjectCard title="InspectWise" description="Interactive building inspection training application" technologies={["React", "Express", "PostgreSQL"]} imageSrc={inspectwiseImage} imageAlt="InspectWise home screen" />

            <ProjectCard title="CatConnect" description="Mobile-focused cat community web application" technologies={["HTML", "CSS", "JavaScript"]} imageSrc={catconnectImage} imageAlt="CatConnect home screen in a mobile mockup" />

            {showAllProjects && (
              <>
                <ProjectCard title="AutoFill Resume Pro" description="Windows desktop resume builder" technologies={["C#", "WinForms", ".NET Framework"]} imageSrc={autofillImage} imageAlt="AutoFill Resume Pro main application screen" />

                <ProjectCard title="QuakeLog NZ" description="New Zealand earthquake data REST API" technologies={["Node.js", "Express", "MySQL"]} imageSrc={quakelogImage} imageAlt="QuakeLog NZ home screen" />

                <ProjectCard title="FixIt" description="Community issue-reporting frontend prototype" technologies={["Figma", "HTML", "JavaScript"]} imageSrc={fixitImage} imageAlt="FixIt home screen" />
              </>
            )}
          </div>

          <button type="button" aria-expanded={showAllProjects} onClick={() => setShowAllProjects(!showAllProjects)} className="mt-8 inline-flex items-center gap-2 text-lg font-semibold text-charcoal transition-colors hover:text-bronze-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze">
            {showAllProjects ? "Show Fewer Projects" : "View All Projects"}

            {showAllProjects ? <ChevronUp aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
          </button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" aria-labelledby="contact-heading" className="bg-cream px-6 md:px-8">
        <div className="mx-auto w-full max-w-360 py-10 md:py-12">
          <h2 id="contact-heading" className="font-heading text-lg font-bold uppercase text-bronze-text">
            Contact
          </h2>

          <p className="mt-6 text-base leading-6 text-charcoal">For collaboration, feedback or professional opportunities, feel free to get in touch.</p>

          <div className="mt-5 max-w-3xl">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
