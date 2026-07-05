// apiNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { NodeWrapper } from './NodeWrapper';

export const ApiNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://api.example.com');
  const [method, setMethod] = useState(data?.method || 'GET');

  return (
    <NodeWrapper id={id} title="API Request">
      <Handle type="target" position={Position.Left} id={`${id}-trigger`} />
      <label>
        Method:
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
        </select>
      </label>
      <label>
        URL:
        <input 
          type="text" 
          value={url} 
          onChange={(e) => setUrl(e.target.value)} 
        />
      </label>
      <Handle type="source" position={Position.Right} id={`${id}-response`} />
    </NodeWrapper>
  );
}
