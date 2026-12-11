export default function WorkCard({ item }) {
  const section = item.type === 'project' ? 'projects' : 'assignments';

  return (
    <a className="workcard workcard-link" href={`#/${section}/${item.id}`}>
      <div className="thumb">
        <img
          src={`${import.meta.env.BASE_URL}${item.preview}`}
          alt={`Preview of ${item.title}`}
          loading="lazy"
        />
      </div>
      <div className="cardbody">
        <div className="meta">Lesson {item.lesson}</div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <span className="card-view">View {item.type}</span>
      </div>
    </a>
  );
}
