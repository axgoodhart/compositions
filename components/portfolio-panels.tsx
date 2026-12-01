import { useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import ideas from "@/lib/portfolio-ideas.json";

type Credit = [name: string, detail: string, years: string];

function Credits({ entries }: { entries: Credit[] }) {
  return <dl className="portfolio-credits">
    {entries.map(([name, detail, years]) => <div key={name}>
      <dt>{name}</dt>
      <dd className="portfolio-years">{years}</dd>
      {detail && <dd className="portfolio-detail">{detail}</dd>}
    </div>)}
  </dl>;
}

const aboutSections = [
  {
    title: "Education",
    content: <>
        <p className="portfolio-label">Music composition, piano, music technology</p>
        <Credits entries={[
          ["Boyer College, Center for the Arts", "Ph.D. in Music Composition", "2024 – hiatus"],
          ["San Francisco Conservatory of Music", "Master of Music", "2014 – 2016"],
          ["Temple University", "Bachelor of Arts in Music, Composition & Piano Performance", "2010 – 2014"],
        ]} />
    </>,
  },
  {
    title: "Experience",
    content: <>
        <p className="portfolio-label">Artist & Educator</p>
        <h3>Composer <span>(Classical Concert Music)</span></h3>
        <h4>Residencies</h4>
        <Credits entries={[
          ["San Jose Chamber Orchestra", "", "2022 – 2024"],
          ["Empire City Men's Chorus", "", "2019"],
        ]} />
        <h4>Festivals</h4>
        <Credits entries={[
          ["Mostly Modern Festival Institute", "Saratoga Springs, NY", "2021"],
          ["1:2:1 by Nick Photinos", "Remote (Chicago, IL)", "2020"],
          ["Oregon Bach Festival Composer's Symposium", "Eugene, OR", "2019"],
          ["Choral Chameleon Institute", "New York, NY", "2018"],
          ["Atlantic Music Festival", "Waterville, ME", "2017"],
          ["European American Music Alliance", "Paris, FR", "2016"],
        ]} />
        <h3>Educator <span>(Music Theory & Composition, Piano Performance)</span></h3>
        <h4>Collegiate</h4>
        <Credits entries={[
          ["Boyer College, Temple University", "Asst. Teaching (4 Classes/Wk)", "2024 – 2025"],
          ["San Francisco State University", "Guest Lecture, Scoring for Film", "2021"],
        ]} />
        <h4>Primary</h4>
        <Credits entries={[
          ["Grisafi Music Institute, Philadelphia", "Private Instructor (Piano)", "2023 – 2024"],
          ["W. Portal Elementary, San Francisco", "Accompanist", "2019"],
          ["Rooftop Elementary, San Francisco", "After School Choir Substitute", "2017"],
        ]} />
        <h4>Private / Freelance</h4>
        <Credits entries={[
          ["Chinese Arts & Music Ctr., San Franc.", "Piano Performance", "2014 – 2017"],
          ["Private Instructor", "Music Composition", "2014 – 2025"],
          ["Portfolio Preparation, Undergraduate", "", "2022 – 2024"],
          ["Portfolio Preparation, Graduate", "", "2020, 2022"],
          ["After School Guidance", "", "2023"],
          ["Jazz Performance and Interpretation", "", "2020"],
          ["Private Instructor (Piano)", "", "2023"],
        ]} />
    </>,
  },
  {
    title: "Other Skills",
    content: <dl className="portfolio-skills">
        <div><dt>Commercial Music</dt><dd>Arranging, Binding + Publishing</dd><dd>Foley Sound, Track Production</dd></div>
        <div><dt>Writing</dt><dd>Literary Fiction, Children's Fiction</dd><dd>Poetry, Stylistic Analysis</dd><dd>Copywriting, Edit/Proofreading</dd></div>
        <div><dt>Office Admin. + Support</dt><dd>Event planning</dd><dd>Facilities tours + liaison</dd><dd>Social media marketing + SEO</dd><dd>Admissions processing</dd><dd>Inbound/Outbound support</dd></div>
        <div><dt>Design</dt><dd>Web - frontend, logic, UX</dd><dd>video + storyboard (film, music)</dd><dd>print + publication</dd></div>
    </dl>,
  },
];

export function AboutPanel({ onClose }: { onClose: () => void }) {
  const id = useId();
  const [activeTab, setActiveTab] = useState(0);
  const content = useRef<HTMLDivElement>(null);
  const quotes = useRef<HTMLDivElement>(null);

  const selectTab = (index: number) => {
    if (index === activeTab) return;
    if (content.current && quotes.current) {
      content.current.scrollTop = Math.min(content.current.scrollTop, quotes.current.offsetHeight);
    }
    setActiveTab(index);
  };

  const handleTabKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = aboutSections.length;
    let next = activeTab;
    switch (event.key) {
      case "ArrowLeft": next = (activeTab + count - 1) % count; break;
      case "ArrowRight": next = (activeTab + 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    selectTab(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus({ preventScroll: true });
  };

  return <section className="info-panel portfolio-panel about-panel" aria-labelledby={`${id}-heading`}>
    <header className="portfolio-header">
      <div>
        <h2 id={`${id}-heading`}>Alexander Goodhart</h2>
        <p className="portfolio-label">Composition · Education · Design</p>
      </div>
      <button className="close-panel" aria-label="Close about" onClick={onClose} autoFocus><X size={22} /></button>
    </header>
    <div className="portfolio-content about-content" ref={content}>
      <div className="portfolio-quotes" ref={quotes}>
        <figure>
          <blockquote>“Alex is capable, extremely intelligent, scary creative.”</blockquote>
          <figcaption>Doug Arthur <span>· Transform Consulting</span></figcaption>
        </figure>
        <figure>
          <blockquote>“By far the most kind, caring, passionate teacher I have ever had; I wish everyone had a teacher like him.”</blockquote>
          <figcaption>M. O’Neill <span>· Piano student</span></figcaption>
        </figure>
      </div>
      <div className="about-tabs" role="tablist" aria-label="About sections" onKeyDown={handleTabKeys}>
        {aboutSections.map(({ title }, index) => <button
          key={title} type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-section-${index}`}
          aria-selected={index === activeTab} tabIndex={index === activeTab ? 0 : -1} onClick={event => {
            selectTab(index);
            event.currentTarget.focus({ preventScroll: true });
          }}
        >{title}</button>)}
      </div>
      {aboutSections.map(({ title, content }, index) => <div
        key={title} className="about-tabpanel" role="tabpanel" id={`${id}-section-${index}`} aria-labelledby={`${id}-tab-${index}`}
        hidden={index !== activeTab} tabIndex={index === activeTab ? 0 : undefined}
      >{content}</div>)}
    </div>
  </section>;
}

const ideaTopics = ["Gallery", "Poetry", "Education", "Critique", "Interactive", "Video", "Support"] as const;
type IdeaTopic = typeof ideaTopics[number];

const ideaCollections: Partial<Record<IdeaTopic, ReactNode>> = {
  Gallery: <div className="portfolio-artwork">
    {ideas.artwork.map((src, index) => <a key={src} href={src} target="_blank" rel="noreferrer" aria-label={`Open artwork ${index + 1} at full size in a new tab`}>
      <img src={src} loading="lazy" alt="" />
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>)}
  </div>,
  Poetry: <>
    <h3>Poetry &amp; Lyrics</h3>
    <p className="portfolio-label">Song Cycles</p>
    {ideas.verse.map(cycle => <details className="portfolio-disclosure" key={cycle.title}>
      <summary>{cycle.title}</summary>
      <div className="portfolio-verse">
        {cycle.items.map(poem => <section key={poem.title}>
          {poem.title && <h4>{poem.title}</h4>}
          <p>{poem.text}</p>
        </section>)}
      </div>
    </details>)}
  </>,
  Interactive: <>
    <h3>Bespoke Apps and Coding Projects</h3>
    {ideas.projects.map(project => <details className="portfolio-disclosure portfolio-project" key={project.name}>
      <summary><img src={project.icon} width="44" height="44" loading="lazy" alt="" />{project.name}</summary>
      <div className="portfolio-project-body">
        <p>{project.description}</p>
        <dl>
          <dt>Category</dt><dd>{project.category}</dd>
          <dt>Date</dt><dd>{project.date}</dd>
          <dt>Technology</dt><dd>{project.tech}</dd>
          <dt>URL</dt><dd>{project.url}</dd>
        </dl>
      </div>
    </details>)}
  </>,
};

export function IdeasPanel() {
  return <div className="portfolio-ideas">
    {ideaTopics.map(topic => {
      const content = ideaCollections[topic];
      return content ? <details className="portfolio-section" key={topic} name="portfolio-ideas">
        <summary>{topic}</summary>
        <div className="portfolio-section-body">{content}</div>
      </details> : <div className="portfolio-upcoming" key={topic}>
        <span>{topic}</span><span className="portfolio-label">Coming soon</span>
      </div>;
    })}
  </div>;
}

export function ContactPanel() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sending = useRef(false);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus("sending");
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "alexgoodhartcomservice",
          template_id: "alexgoodhartcomcontact",
          user_id: "bByyGd0f-kYpQZDdt",
          template_params: {
            name: data.get("name"),
            email: data.get("email"),
            phone: data.get("phone") || "Not provided",
            message: data.get("message"),
          },
        }),
      });
      if (!response.ok) throw new Error("EmailJS could not send the message");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return <>
    <p>I look forward to your message.</p>
    <form className="portfolio-contact" onSubmit={sendMessage}>
      <fieldset disabled={status === "sending"}>
        <label>Name *<input name="name" autoComplete="name" required /></label>
        <label>Email *<input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Message *<textarea name="message" rows={5} placeholder="Your message here..." required /></label>
        <button type="submit">{status === "sending" ? "Sending…" : "Send Message"}<ArrowUpRight size={16} aria-hidden="true" /></button>
      </fieldset>
      <p className="portfolio-contact-status" data-status={status} role="status">
        {status === "sent" && "Message sent successfully! I'll get back to you soon."}
        {status === "error" && "Your message couldn’t be sent. Please try again."}
      </p>
    </form>
  </>;
}