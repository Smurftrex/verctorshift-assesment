// textNode.js

import { useState, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { NodeWrapper } from './NodeWrapper';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  useEffect(() => {
    // Dynamically adjust height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }

    // Extract variables
    const regex = /{{\s*([a-zA-Z_$][0-9a-zA-Z_$]*)\s*}}/g;
    let match;
    const foundVars = new Set();
    while ((match = regex.exec(currText)) !== null) {
      foundVars.add(match[1]);
    }
    setVariables(Array.from(foundVars));
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <NodeWrapper id={id} title="Text">
      {variables.map((v, i) => (
        <Handle
          key={`${id}-${v}`}
          type="target"
          position={Position.Left}
          id={`${id}-${v}`}
          style={{ top: `${(i + 1) * 100 / (variables.length + 1)}%` }}
        />
      ))}
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          rows={1}
        />
      </label>
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </NodeWrapper>
  );
}
