// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar">
            <DraggableNode type='customInput' label='Input' />
            <DraggableNode type='llm' label='LLM' />
            <DraggableNode type='customOutput' label='Output' />
            <DraggableNode type='text' label='Text' />
            <DraggableNode type='note' label='Note' />
            <DraggableNode type='delay' label='Delay' />
            <DraggableNode type='condition' label='Condition' />
            <DraggableNode type='api' label='API Request' />
            <DraggableNode type='combine' label='Combine' />
        </div>
    );
};
