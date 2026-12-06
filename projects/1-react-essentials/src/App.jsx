import { CORE_CONCEPTS, EXAMPLES } from './data';

import { useState } from 'react';

import Header from './components/Header';
import CoreConcept from './components/CoreConcept';
import TabButton from './components/TabButton';

export default function App() {
  const [selectedTab, setSelectedTab] = useState();

  function tabClickHandler(clickedTab) {
    // clickedTab => 'components', 'jsx', 'props', 'state'

    setSelectedTab(clickedTab);
  }

  let tabContent = <p className="font-bold">Select example above.</p>;

  if (selectedTab) {
    tabContent = (
      <div className="space-y-4 w-full">
        <h3 className="text-xl font-bold">{EXAMPLES[selectedTab].title}</h3>
        <p>{EXAMPLES[selectedTab].description}</p>
        <pre className="text-sm">{EXAMPLES[selectedTab].code}</pre>
      </div>
    );
  }

  return (
    <div className="min-h-350 bg-[radial-gradient(#280a48,#20043d)] text-[#ebe7ef] flex flex-col items-center">
      {/* Page header */}
      <Header />

      {/* Main content block */}
      <main>
        {/* Core concepts section */}
        <section className="flex flex-col items-center p-8 bg-[#140524] rounded-lg shadow-2xl">
          {/* Core concepts heading */}
          <h2 className="mb-6 font-condensed font-bold text-2xl text-[#a18aba]">
            Core Concepts
          </h2>
          {/* List of core concepts */}
          <ul className="flex gap-8">
            {CORE_CONCEPTS.map((concept) => (
              <CoreConcept key={concept.title} {...concept} />
            ))}
          </ul>
        </section>

        {/* Examples section */}
        <section className="flex flex-col mt-12">
          {/* Examples heading */}
          <h2 className="mb-6 font-condensed font-bold text-2xl text-[#a18aba]">
            Examples
          </h2>

          {/* Examples tab buttons */}
          <menu className="flex gap-2">
            <TabButton
              isActive={selectedTab === 'components'}
              onClick={() => tabClickHandler('components')}
            >
              Components
            </TabButton>
            <TabButton
              isActive={selectedTab === 'jsx'}
              onClick={() => tabClickHandler('jsx')}
            >
              JSX
            </TabButton>
            <TabButton
              isActive={selectedTab === 'props'}
              onClick={() => tabClickHandler('props')}
            >
              Props
            </TabButton>
            <TabButton
              isActive={selectedTab === 'state'}
              onClick={() => tabClickHandler('state')}
            >
              State
            </TabButton>
          </menu>

          {/* Tab content */}
          <div className="p-4 mt-4 rounded-lg bg-[#2f1d43] shadow-lg w-210">
            {tabContent}
          </div>
        </section>
      </main>
    </div>
  );
}
