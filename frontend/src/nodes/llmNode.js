// llmNode.js

import { Handle, Position } from 'reactflow';
import { NodeWrapper } from './NodeWrapper';

export const LLMNode = ({ id, data }) => {
  return (
    <NodeWrapper id={id} title="LLM">
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{top: `${100/3}%`}}
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{top: `${200/3}%`}}
      />
      <span>This is a LLM.</span>
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
      />
    </NodeWrapper>
  );
}
