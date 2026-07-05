// noteNode.js

import { useState } from 'react';
import { NodeWrapper } from './NodeWrapper';

export const NoteNode = ({ id, data }) => {
  const [noteText, setNoteText] = useState(data?.noteText || 'Write a note...');

  return (
    <NodeWrapper id={id} title="Note">
      <textarea
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        style={{ minHeight: '60px', backgroundColor: '#fffbe6' }}
      />
    </NodeWrapper>
  );
}
