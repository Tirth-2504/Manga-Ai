import React, { useState } from 'react';
import StoryInput from './StoryInput';
import PanelViewer from './PanelViewer';
import CharacterPreview from './CharacterPreview';

function App() {
  const [data, setData] = useState(null);

  return (
    <div>
      <h1>MangaMind</h1>
      <StoryInput setData={setData} />
      {data && (
        <>
          <CharacterPreview characters={data.characters} prompt={data.character_prompt} />
          <PanelViewer panels={data.panels} />
        </>
      )}
    </div>
  );
}

export default App;