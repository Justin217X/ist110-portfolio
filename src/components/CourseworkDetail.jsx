export default function CourseworkDetail({ item, items }) {
  const currentIndex = items.findIndex((entry) => entry.id === item.id);
  const previous = currentIndex > 0 ? items[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < items.length - 1
      ? items[currentIndex + 1]
      : null;
  const section = item.type === 'project' ? 'projects' : 'assignments';
  const fileUrl = `${import.meta.env.BASE_URL}${item.file}`;
  const previewUrl = `${import.meta.env.BASE_URL}${item.preview}`;

  return (
    <article className="coursework-detail">
      <a href={`#/${section}`} className="back-button">
        ← Back to {section}
      </a>
      <div className="pageheading">
        <div className="eyebrow">
          Lesson {item.lesson} / {item.type}
        </div>
        <h1>{item.title}</h1>
      </div>
      <div className="detailbody">
        <h2>Assignment Overview</h2>
        <p>{item.assignmentPrompt}</p>
        <h2>What I Did</h2>
        <p>{item.description}</p>
        <h2>My Work</h2>
        {item.type === 'project' ? (
          <div className="project-artifact">
            <a
              className="project-image-link"
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open full infographic in a new tab"
            >
              <img
                className="work-preview project-preview"
                src={previewUrl}
                alt={item.title}
              />
            </a>
            <a
              className="action-link"
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open full infographic
            </a>
          </div>
        ) : (
          <div className="document-artifact">
            <div className="pdf-viewer-label">
              Original submission · Scroll inside the viewer to read all pages
            </div>
            <iframe
              className="pdf-viewer"
              src={`${fileUrl}#page=1&view=FitH`}
              title={`${item.title} PDF document`}
              loading="lazy"
            />
            <p className="pdf-fallback">
              If the document does not display, use the button below.
            </p>
            <a
              className="action-link"
              href={fileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open PDF in new tab
            </a>
          </div>
        )}
        <h2>Skills Acquired</h2>
        <p>{item.skills.join(', ')}</p>
        <h2>Reflection</h2>
        <p>{item.reflection}</p>
      </div>
      <div
        className="coursework-pagination"
        role="navigation"
        aria-label={`${section} navigation`}
      >
        <div className="coursework-pagination-row">
          {previous ? (
            <a
              className="secondary-button pagination-item"
              href={`#/${section}/${previous.id}`}
            >
              <span className="pagination-direction">
                ← Previous {item.type === 'project' ? 'project' : 'assignment'}
              </span>
              <span className="pagination-title">{previous.title}</span>
            </a>
          ) : (
            <span className="pagination-spacer" />
          )}
          {next ? (
            <a
              className="secondary-button pagination-item pagination-next"
              href={`#/${section}/${next.id}`}
            >
              <span className="pagination-direction">
                Next {item.type === 'project' ? 'project' : 'assignment'} →
              </span>
              <span className="pagination-title">{next.title}</span>
            </a>
          ) : (
            <span className="pagination-spacer" />
          )}
        </div>
        <a className="back-button pagination-back" href={`#/${section}`}>
          ← Back to {section}
        </a>
      </div>
    </article>
  );
}
