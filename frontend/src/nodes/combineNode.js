// combineNode.js

import { Handle, Position } from 'reactflow';
import { NodeWrapper } from './NodeWrapper';

export const CombineNode = ({ id, data }) => {
  return (
    <NodeWrapper id={id} title="Combine">
      <Handle type="target" position={Position.Left} id={`${id}-in1`} style={{ top: '30%' }} />
      <Handle type="target" position={Position.Left} id={`${id}-in2`} style={{ top: '70%' }} />
      
      <span>Combine 2 Inputs</span>
      
      <Handle type="source" position={Position.Right} id={`${id}-out`} />
    </NodeWrapper>
  );
}
