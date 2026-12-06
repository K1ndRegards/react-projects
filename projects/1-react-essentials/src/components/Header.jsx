import coreConceptsImg from '../assets/react-core-concepts.png';

const reactDescriptions = ['Fundamental', 'Crucial', 'Core'];

function getRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

export default function Header() {
  return (
    <header className="flex flex-col items-center py-12">
      <div className="w-40 aspect-video overflow-hidden">
        <img
          src={coreConceptsImg}
          alt="React Essentials"
          className="w-full h-full object-cover"
        />
      </div>
      <h1 className="text-[80px] font-condensed font-bold gradient-title">
        React Essentials
      </h1>
      <h2 className="text-[#8964b0] text-xl font-condensed">
        {reactDescriptions[getRandomInt(reactDescriptions.length - 1)]} React
        concepts you will need for almost any app you are going to build!
      </h2>
    </header>
  );
}
