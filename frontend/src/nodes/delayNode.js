// delayNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { NodeWrapper } from './NodeWrapper';

export const DelayNode = ({ id, data }) => {
  const [delay, setDelay] = useState(data?.delay || 1000);

  return (
    <NodeWrapper id={id} title="Delay">
      <Handle type="target" position={Position.Left} id={`${id}-in`} />
      <label>
        Delay (ms):
        <input 
          type="number" 
          value={delay} 
          onChange={(e) => setDelay(e.target.value)} 
          step="100"
        />
      </label>
      <Handle type="source" position={Position.Right} id={`${id}-out`} />
    </NodeWrapper>
  );
}
