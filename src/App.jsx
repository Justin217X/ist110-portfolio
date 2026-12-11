import { useEffect, useState } from 'react';
import DiscussionPost from './components/DiscussionPost';
import WorkCard from './components/WorkCard';
import CourseworkDetail from './components/CourseworkDetail';
import HorizontalScroller from './components/HorizontalScroller';
import { discussions } from './data/discussions';
import { assignments, projects } from './data/coursework';

const courseReflection = {
  learned:
    'IST 110 covered a wider range of topics than I originally expected. Some lessons, like programming, HTML, and JavaScript, were already familiar to me because of my Software Engineering major. Others, especially the hardware dissection, OSINT, privacy, and information retrieval assignments, made me think about how technology is used outside of writing code. I also liked seeing how topics from different lessons connected, such as binary representation, data organization, and the way computers process information.',
  growth:
    'One of the things I worked on this semester was communicating technical concepts clearly. For example, the computational thinking and phishing infographics required me to decide what information was important and explain it visually without overcrowding the page. The discussion posts also gave me practice explaining my reasoning, whether I was comparing programming languages or talking about privacy and databases. I still want to improve at explaining technical choices, but these activities helped me practice that in different ways.',
  forward:
    "The course also reminded me that having programming experience doesn't mean I understand every part of IT. I learned more about hardware, research, privacy, cybersecurity, and how organizations use information systems. Going forward, I want to keep building applications while paying more attention to the people using them, the information they collect, and how clearly I explain my work. Putting this portfolio together has also given me a place to look back at what I completed and how my understanding developed throughout the semester.",
};
// Skills are grouped by the lessons and activities where they were practiced.
const skills = [
  {
    name: 'Information Literacy',
    source: 'L01 - Virtual Information Treasure Hunt',
  },
  {
    name: 'Computing Fundamentals',
    source: 'L02 - Binary Representation; L04 - Hardware Dissection Lab',
  },
  {
    name: 'Computational Thinking',
    source:
      'L03 - Computational Problem-Solving Infographic; L06 - Python Programming',
  },
  {
    name: 'Research & Critical Thinking',
    source: 'L07 - CODIS Cold Case; L12 - Cybercrime Assignment',
  },
  {
    name: 'Data Organization',
    source: 'L07 - SQL; L07 - Music Genome Project',
  },
  { name: 'Web Development', source: 'L09 - HTML and JavaScript' },
  {
    name: 'Cybersecurity & Privacy Awareness',
    source:
      'L10 - Phishing Infographic; L11 - What Do Companies Know About You?',
  },
  {
    name: 'Visual & Written Communication',
    source:
      'L03 - Computational Thinking Infographic; L08 - OSINT Presentation',
  },
];
const sections = [
  'home',
  'assignments',
  'projects',
  'discussions',
  'reflection',
];

function getLocation() {
  const [name, id] = window.location.hash.replace(/^#\/?/, '').split('/');
  return { page: sections.includes(name) ? name : 'home', id };
}

function PageHeading({ title, description, eyebrow = 'Coursework' }) {
  return (
    <div className="pageheading">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {description && <p className="sub">{description}</p>}
    </div>
  );
}

function WorkCards({ items }) {
  return (
    <div className="workgrid">
      {items.map((item) => (
        <WorkCard key={item.id} item={item} />
      ))}
    </div>
  );
}

function DiscussionList({ activeId }) {
  return (
    <div className="discussion-list">
      {discussions.map((discussion) => (
        <DiscussionPost
          key={discussion.id}
          discussion={discussion}
          selected={discussion.id === activeId}
        />
      ))}
    </div>
  );
}

function DiscussionPreviews() {
  return discussions.map((discussion) => (
    <a
      key={discussion.id}
      className="discussion-preview-card"
      href={`#/discussions/${discussion.id}`}
    >
      <span className="meta">{discussion.lesson}</span>
      <h3>{discussion.title}</h3>
      <p>Read the original post and reflection.</p>
      <span className="preview-view">View discussion</span>
    </a>
  ));
}

function Skills() {
  return (
    <div className="skillgrid">
      {skills.map((skill) => (
        <div className="skill" key={skill.name}>
          <h3>{skill.name}</h3>
          <p>{skill.source}</p>
        </div>
      ))}
    </div>
  );
}

function Home() {
  const [category, setCategory] = useState('assignments');
  const labels = {
    assignments: 'Assignments',
    projects: 'Projects',
    discussions: 'Discussion Posts',
  };
  return (
    <>
      <section className="intro">
        <div>
          <div className="eyebrow">Penn State - Fall 2026</div>
          <h1>
            IST 110
            <br />
            Learning Portfolio
          </h1>
          <p>
            Hi, I'm Justin, a Software Engineering student with a minor in
            Information Sciences and Technology. This portfolio is a collection
            of my coursework and experiences throughout IST 110.
          </p>
        </div>
        <aside className="semester">
          <strong>IST 110</strong>
          <br />
          Introduction to
          <br />
          Information Sciences
          <br />
          and Technology
        </aside>
      </section>
      <section className="section">
        <div className="sectionhead">
          <h2>My Work</h2>
        </div>
        <div className="tabs">
          {Object.entries(labels).map(([key, value]) => (
            <button
              key={key}
              type="button"
              className={category === key ? 'active' : ''}
              onClick={() => setCategory(key)}
            >
              {value}
            </button>
          ))}
        </div>
        <HorizontalScroller
          key={category}
          label={category}
          seeAllHref={`#/${category}`}
        >
          {category === 'assignments' &&
            assignments.map((item) => <WorkCard key={item.id} item={item} />)}
          {category === 'projects' &&
            projects.map((item) => <WorkCard key={item.id} item={item} />)}
          {category === 'discussions' && <DiscussionPreviews />}
        </HorizontalScroller>
      </section>
      <section className="section">
        <h2>Skills Acquired</h2>
        <Skills />
      </section>
      <section className="section">
        <h2>Reflection</h2>
        <div className="reflection">
          <p>
            IST 110 covered more than just the programming topics I was already
            familiar with. The assignments and discussions helped me explore
            hardware, information literacy, security, privacy, and how
            technology is used by organizations.
          </p>
          <a className="secondary-button" href="#/reflection">
            Read my reflection
          </a>
        </div>
      </section>
    </>
  );
}

function Reflection() {
  return (
    <>
      <PageHeading title="Course Reflection" eyebrow="Fall 2026" />
      <div className="detailbody">
        <h2>What I Learned</h2>
        <p>{courseReflection.learned}</p>
        <h2>Skills Acquired</h2>
        <Skills />
        <h2>Personal Growth</h2>
        <p>{courseReflection.growth}</p>
        <h2>Moving Forward</h2>
        <p>{courseReflection.forward}</p>
      </div>
    </>
  );
}

export default function App() {
  const [location, setLocation] = useState(getLocation);
  useEffect(() => {
    function onHashChange() {
      setLocation(getLocation());
      if (getLocation().page !== 'discussions' || !getLocation().id)
        window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  const { page, id } = location;
  const detail =
    page === 'assignments'
      ? assignments.find((x) => x.id === id)
      : page === 'projects'
      ? projects.find((x) => x.id === id)
      : null;
  const nav = [
    ['home', 'Home'],
    ['assignments', 'Assignments'],
    ['projects', 'Projects'],
    ['discussions', 'Discussions'],
    ['reflection', 'Reflection'],
  ];
  return (
    <div className="portfolio-root">
      <header>
        <div className="navwrap">
          <a className="brand" href="#/">
            Justin Hued <span>/ IST 110</span>
          </a>
          <nav>
            {nav.map(([target, label]) => (
              <a
                key={target}
                className={page === target ? 'active' : ''}
                href={target === 'home' ? '#/' : `#/${target}`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main>
        {page === 'home' && <Home />}
        {detail && (
          <CourseworkDetail
            item={detail}
            items={page === 'projects' ? projects : assignments}
          />
        )}
        {page === 'assignments' && !detail && (
          <>
            <PageHeading
              title="Assignments"
              description="Activities and individual reflections from IST 110."
            />
            <WorkCards items={assignments} />
          </>
        )}
        {page === 'projects' && !detail && (
          <>
            <PageHeading
              title="Projects"
              description="Infographics and project work completed during IST 110."
            />
            <WorkCards items={projects} />
          </>
        )}
        {page === 'discussions' && (
          <>
            <PageHeading
              title="Discussion Posts"
              description="My contributions to class discussions throughout the semester."
            />
            <DiscussionList activeId={id} />
          </>
        )}
        {page === 'reflection' && <Reflection />}
      </main>
    </div>
  );
}
