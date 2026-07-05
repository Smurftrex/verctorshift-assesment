// conditionNode.js

import { Handle, Position } from 'reactflow';
import { NodeWrapper } from './NodeWrapper';

export const ConditionNode = ({ id, data }) => {
  return (
    <NodeWrapper id={id} title="Condition">
      <Handle type="target" position={Position.Left} id={`${id}-in`} />
      <span>If / Else</span>
      <Handle type="source" position={Position.Right} id={`${id}-true`} style={{ top: '30%' }} />
      <span style={{ position: 'absolute', right: '-35px', top: '23%', fontSize: '10px' }}>True</span>
      
      <Handle type="source" position={Position.Right} id={`${id}-false`} style={{ top: '70%' }} />
      <span style={{ position: 'absolute', right: '-40px', top: '63%', fontSize: '10px' }}>False</span>
    </NodeWrapper>
  );
}
