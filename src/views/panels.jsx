import { about, compare, contact, steps } from "../data/profile";

export function Intro({ as: Title }) {
  return (
    <>
      <Title>I make videos move.</Title>
      <p>{about.name}, video editor in Indonesia. Turn the dial to see my work.</p>
    </>
  );
}

export function Kind({ as: Title, item, index, show }) {
  return (
    <>
      <Title>{item.title}</Title>
      <p>{item.text}</p>
      {item.videos.length ? (
        <ul className="takes">
          {item.videos.map((video, i) => (
            <li key={video.url}>
              <button
                type="button"
                aria-pressed={i === index}
                aria-label={`Show ${video.title}`}
                onClick={() => show(i)}
              >
                {video.image ? <img src={video.image} alt="" /> : i + 1}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Videos are on the way.</p>
      )}
    </>
  );
}

export function Process({ as: Title }) {
  return (
    <>
      <Title>From raw files to finished video</Title>
      <ol className="steps">
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <p>
        Drag the line to see a shot before and after the edit.
        {compare.isSample && " This one is a sample."}
      </p>
    </>
  );
}

export function About({ as: Title }) {
  return (
    <>
      <Title>Hi, I’m {about.name.split(" ")[0]}</Title>
      {about.story.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <div className="facts">
        {about.experience.map((job) => (
          <div key={job.role}>
            <b>{job.role}</b>
            <span>{[job.place, job.time].filter(Boolean).join(", ")}</span>
          </div>
        ))}
        <div>
          <b>Tools</b>
          <span>{about.tools.join(", ")}</span>
        </div>
      </div>
    </>
  );
}

export function Contact({ as: Title }) {
  const links = [
    ["WhatsApp", `https://wa.me/${contact.whatsapp}`],
    ["Email", `mailto:${contact.email}`],
    ["Instagram", `https://www.instagram.com/${contact.instagram}/`],
    ["LinkedIn", contact.linkedin],
    ["CV", contact.cv],
  ].filter(([, href]) => href);

  return (
    <>
      <Title>Let’s make something worth watching</Title>
      <p>
        I’m open to freelance projects and job opportunities. Got a project?
        Message me on WhatsApp. Hiring? Email works best.
      </p>
      <ul className="links">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              className="button"
              href={href}
              {...(href.startsWith("mailto:")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
