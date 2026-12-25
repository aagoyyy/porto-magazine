/* eslint-disable react-refresh/only-export-components -- this file is a list of pages, not a component */
import Clip from "../components/Clip";
import Compare from "../components/Compare";
import { about, compare, contact, steps } from "../data/profile";
import { work } from "../data/work";

const [first, last] = [about.name.split(" ")[0], about.name.split(" ").slice(1).join(" ")];
const kind = (slug) => work.find((item) => item.slug === slug);
const talking = kind("talking-head");
const motion = kind("motion-graphics");
const organic = kind("organic-social-content");
const longform = kind("longform");

const contents = [
  ["talking-head", talking.title, talking.headline, 4],
  ["motion-graphics", motion.title, motion.headline, 6],
  ["organic-social-content", organic.title, organic.headline, 8],
  ["longform", longform.title, longform.headline, 10],
  ["process", "How it’s made", "From raw files to finished video", 12],
  ["interview", "Interview", `${first} on finding the moment`, 14],
  ["contact", "Contact", "Let’s make something", 16],
];

export const links = [
  ["WhatsApp", `https://wa.me/${contact.whatsapp}`],
  ["Email", `mailto:${contact.email}`],
  ["Instagram", `https://www.instagram.com/${contact.instagram}/`],
  ["LinkedIn", contact.linkedin],
  ["CV", contact.cv],
].filter(([, href]) => href);

const Empty = () => <p className="empty">Videos are on the way.</p>;

// In printing order. Each page gets { playing, open, goTo }; `slug` lets the
// contents page and /work/<slug> find it.
export const pages = [
  {
    name: "cover",
    label: "Cover",
    render: ({ playing, open }) => (
      <>
        {talking.videos[2] && (
          <Clip video={talking.videos[2]} open={open} playing={playing} caption={false} />
        )}
        <p className="masthead" aria-hidden="true">
          Agoyy
        </p>
        <div className="cover-lines">
          <h1>I make videos move.</h1>
          <p>
            The portfolio of {about.name}, video editor in Indonesia
          </p>
        </div>
      </>
    ),
  },
  {
    name: "photo",
    label: "Inside cover",
    render: ({ playing, open }) =>
      organic.videos[1] ? <Clip video={organic.videos[1]} open={open} playing={playing} /> : <Empty />,
  },
  {
    name: "contents",
    label: "Contents",
    render: ({ goTo }) => (
      <>
        <h2>In this issue</h2>
        <ol>
          {contents.map(([slug, title, line, page]) => (
            <li key={slug}>
              <button type="button" onClick={() => goTo(slug)}>
                <b>{page}</b>
                <span>
                  {title}
                  <small>{line}</small>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    name: "full",
    slug: talking.slug,
    label: talking.title,
    render: ({ playing, open }) =>
      talking.videos[0] ? <Clip video={talking.videos[0]} open={open} playing={playing} /> : <Empty />,
  },
  {
    name: "article",
    label: talking.title,
    render: ({ playing, open }) => (
      <>
        <p className="kind">{talking.title}</p>
        <h2>{talking.headline}</h2>
        <p className="lead drop">{talking.article}</p>
        <div className="pair">
          {talking.videos.slice(1, 3).map((video) => (
            <Clip key={video.url} video={video} open={open} playing={playing} />
          ))}
        </div>
      </>
    ),
  },
  {
    name: "title",
    slug: motion.slug,
    label: motion.title,
    render: () => (
      <>
        <p className="kind">{motion.title}</p>
        <h2>
          {motion.headline.split(" ").map((word) => (
            <span key={word}>{word}</span>
          ))}
        </h2>
        <p className="lead">{motion.article}</p>
      </>
    ),
  },
  {
    name: "stack",
    label: motion.title,
    render: ({ playing, open }) =>
      motion.videos.length ? (
        motion.videos.slice(0, 3).map((video) => (
          <Clip key={video.url} video={video} open={open} playing={playing} />
        ))
      ) : (
        <Empty />
      ),
  },
  {
    name: "note",
    slug: organic.slug,
    label: organic.title,
    render: ({ playing, open }) => (
      <>
        <p className="kind">{organic.title}</p>
        <h2>{organic.headline}</h2>
        {organic.videos[0] && <Clip video={organic.videos[0]} open={open} playing={playing} />}
      </>
    ),
  },
  {
    name: "scraps",
    label: organic.title,
    render: ({ playing, open }) => (
      <>
        {organic.videos.slice(1, 3).map((video) => (
          <Clip key={video.url} video={video} open={open} playing={playing} />
        ))}
        <p className="lead">{organic.article}</p>
      </>
    ),
  },
  {
    name: "wide-left",
    slug: longform.slug,
    label: longform.title,
    render: ({ playing, open }) => (
      <>
        {longform.videos[0] && <Clip video={longform.videos[0]} open={open} playing={playing} />}
        <p className="kind">{longform.title}</p>
        <h2>{longform.headline}</h2>
        <p className="lead drop">{longform.article}</p>
      </>
    ),
  },
  {
    name: "wide-right",
    label: longform.title,
    render: ({ playing, open }) =>
      longform.videos.slice(1, 3).map((video) => (
        <Clip key={video.url} video={video} open={open} playing={playing} />
      )),
  },
  {
    name: "process",
    slug: "process",
    label: "How it’s made",
    render: () => (
      <>
        <h2>From raw files to finished video</h2>
        <ol>
          {steps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    name: "retouch",
    label: "Before and after",
    render: () => (
      <>
        <Compare />
        <h2>Same shot, after the edit</h2>
        <p className="lead">
          Drag the line across the picture. Colour and contrast decide whether a
          clip looks like a file or like something worth watching.
          {compare.isSample && " This one is a sample."}
        </p>
      </>
    ),
  },
  {
    name: "portrait",
    slug: "interview",
    label: "Interview",
    render: () => (
      <>
        <img src={about.photo} alt={about.photoIsSample ? "A hand holding a film camera" : about.name} />
        <h2>
          {first}
          <small>{last}</small>
        </h2>
        {about.photoIsSample && <p className="credit">Sample photo</p>}
      </>
    ),
  },
  {
    name: "interview",
    label: "Interview",
    render: () => (
      <>
        <dl>
          {about.interview.map(([question, answer]) => (
            <div key={question}>
              <dt>{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
        <div className="facts">
          <div>
            <h3>Experience</h3>
            {about.experience.map((job) => (
              <p key={job.role}>
                <b>{job.role}</b>
                {[job.place, job.time].filter(Boolean).join(", ")}
              </p>
            ))}
          </div>
          <div>
            <h3>Tools</h3>
            <p>{about.tools.join(", ")}</p>
          </div>
        </div>
      </>
    ),
  },
  {
    name: "back",
    slug: "contact",
    label: "Contact",
    render: () => (
      <>
        <h2>Let’s make something worth watching</h2>
        <ul>
          {links.map(([label, href]) => (
            <li key={label}>
              <a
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
        <p>© 2026 {about.name}</p>
      </>
    ),
  },
];
