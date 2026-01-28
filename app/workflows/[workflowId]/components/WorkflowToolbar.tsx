'use client';

import { Button } from '@/components/ui/button';
import { Play, Save, Plus, Undo, Redo, Trash2, Download } from 'lucide-react';
import { useWorkflowStore } from '@/store/workflow.store';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface WorkflowToolbarProps {
  workflowId: string;
  onSave: () => void;
  onExecute: () => void;
  isSaving: boolean;
  isExecuting: boolean;
}

export function WorkflowToolbar({
  workflowId,
  onSave,
  onExecute,
  isSaving,
  isExecuting,
}: WorkflowToolbarProps) {
  const { isDirty, addNode, deleteNode, selectedNodes, clearSelection } = useWorkflowStore();

  const handleAddNode = (type: string) => {
    const newNode = {
      id: `node-${Date.now()}`,
      type: type as any,
      name: `${type} Node`,
      position: { x: 100, y: 100 },
      data: {},
      inputs: [],
      outputs: [],
    };
    addNode(newNode);
  };

  const handleDeleteSelected = () => {
    selectedNodes.forEach((nodeId) => deleteNode(nodeId));
    clearSelection();
  };

  return (
    <div className="flex items-center justify-between border-b border-border bg-background px-4 py-2">
      <div className="flex items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              {'Add Node'}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>{'Process Nodes'}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => handleAddNode('upstream')}>
              {'Upstream'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAddNode('downstream')}>
              {'Downstream'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAddNode('chromatography')}>
              {'Chromatography'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAddNode('tff')}>
              {'TFF'}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>{'Utility Nodes'}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => handleAddNode('analysis')}>
              {'Analysis'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAddNode('decision')}>
              {'Decision'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAddNode('data-input')}>
              {'Data Input'}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleAddNode('data-output')}>
              {'Data Output'}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="outline"
          size="sm"
          onClick={handleDeleteSelected}
          disabled={selectedNodes.length === 0}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          {'Delete'}
        </Button>

        <div className="mx-2 h-6 w-px bg-border" />

        <Button variant="outline" size="sm" disabled>
          <Undo className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" disabled>
          <Redo className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        {isDirty && (
          <span className="text-xs text-muted-foreground">{'Unsaved changes'}</span>
        )}
        <Button variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          {'Export'}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onSave}
          disabled={!isDirty || isSaving}
        >
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
        <Button
          size="sm"
          onClick={onExecute}
          disabled={isExecuting}
        >
          <Play className="mr-2 h-4 w-4" />
          {isExecuting ? 'Running...' : 'Execute'}
        </Button>
      </div>
    </div>
  );
}
