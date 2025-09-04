export default function DestinationCard({ image, title, description }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden max-w-sm">
      <h3>{title}</h3>
      <p>{description}</p>
      <img src={image} alt={title} />
    </div>
  );
}