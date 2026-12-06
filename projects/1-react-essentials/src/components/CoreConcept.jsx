export default function CoreConcept({ image, title, description }) {
  return (
    <li className="flex flex-col items-center">
      <div className="w-24 aspect-square">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <h2 className="text-lg text-[#ebe7ef] font-bold pb-4">{title}</h2>
      <p className="text-sm max-w-40 text-center">{description}</p>
    </li>
  );
}
