import React, { useState } from 'react';
import { diffLines } from 'diff';
import './App.css';

function App() {
  const [left, setLeft] = useState(`Hello, this is sample text.
It has multiple lines.
You can compare any text here.`);

  const [right, setRight] = useState(`Hello, this is changed text.
It has multiple lines.
This line is different.`);

  const [diffHtml, setDiffHtml] = useState('');

  const compare = () => {
    try {
      const diff = diffLines(left, right);
      const html = diff.map(part => {
        const color = part.added ? '#dfd' :
                     part.removed ? '#fdd' : 'transparent';
        const decoration = part.added ? 'none' :
                          part.removed ? 'line-through' : 'none';
        return `<span style="display: block; background: ${color}; text-decoration: ${decoration};">${part.value}</span>`;
      }).join('');

      if (!html) {
        setDiffHtml('<p style="padding:1rem;color:#28a745;font-weight:bold;">No differences found!</p>');
        return;
      }

      setDiffHtml(`<div style="font-family: monospace; white-space: pre;">${html}</div>`);
    } catch (e) {
      alert('Invalid JSON!\n\n' + e.message);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>JSON Diff Tool</h1>
        <p>Like Diffchecker – structural diff with colors</p>
      </header>

      <div className="inputs">
        <div className="editor">
          <label>Left JSON</label>
          <textarea value={left} onChange={e => setLeft(e.target.value)} rows={12} />
        </div>

        <div className="actions">
          <button className="compare-btn" onClick={compare}>
            Compare
          </button>
          <button
            className="clear-btn"
            onClick={() => {
              setLeft('{}');
              setRight('{}');
              setDiffHtml('');
            }}
          >
            Clear
          </button>
        </div>

        <div className="editor">
          <label>Right JSON</label>
          <textarea value={right} onChange={e => setRight(e.target.value)} rows={12} />
        </div>
      </div>

      <div className="diff-container">
        <label>Diff Result</label>
        <div className="diff" dangerouslySetInnerHTML={{ __html: diffHtml }} />
      </div>
    </div>
  );
}

export default App;