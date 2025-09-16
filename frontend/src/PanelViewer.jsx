import React from 'react';

function PanelViewer({ panels }) {
  return (
    <div>
      <h2>Manga Panels</h2>
      {panels.map(p => (
        <div key={p.panel}>
          <strong>Panel {p.panel}:</strong> {p.text}
        </div>
      ))}
    </div>
  );
}

export default PanelViewer;