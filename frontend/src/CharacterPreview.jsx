import React from 'react';

function CharacterPreview({ characters, prompt }) {
  return (
    <div>
      <h2>Characters</h2>
      <p><strong>Prompt:</strong> {prompt.join(', ')}</p>
      <ul>
        {characters.map((char, i) => <li key={i}>{char}</li>)}
      </ul>
    </div>
  );
}

export default CharacterPreview;