export default function SectionHead({ title, n }) {
  return (
    <div className="sh">
      <h2>{title}</h2>
      <span className="n">{n}</span>
    </div>
  );
}
