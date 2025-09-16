import React, { useState } from 'react';
import { generateManga } from './api';

function StoryInput({ setData }) {
  const [story, setStory] = useState('');

  const handleSubmit = async () => {
    const result = await generateManga(story);
    setData(result);
  };

  return (
    <div>
      <textarea value={story} onChange={e => setStory(e.target.value)} placeholder="Write your story..." />
      <button onClick={handleSubmit}>Generate Manga</button>
    </div>
  );
}

export default StoryInput;