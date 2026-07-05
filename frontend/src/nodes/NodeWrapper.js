import React from 'react';
import { Handle, Position } from 'reactflow';

export const NodeWrapper = ({ id, title, children }) => {
  return (
    <div className="custom-node">
      <div className="custom-node__header">
        {title}
      </div>
      <div className="custom-node__body">
        {children}
      </div>
    </div>
  );
};
