'use client';

import React from "react"

import { useWorkflowStore } from '@/store/workflow.store';
import { Card } from '@/components/ui/card';
import type { WorkflowNode } from '@/types/workflow';

interface WorkflowCanvasProps {
  workflowId: string;
}

export function WorkflowCanvas({ workflowId }: WorkflowCanvasProps) {
  const { nodes, edges, selectedNodes, selectNode } = useWorkflowStore();

  const handleNodeClick = (nodeId: string, e: React.MouseEvent) => {
    const isMultiSelect = e.metaKey || e.ctrlKey;
    selectNode(nodeId, isMultiSelect);
  };

  return (
    <Card className="relative h-[600px] overflow-hidden bg-muted/20">
      <svg className="absolute inset-0 h-full w-full">
        {/* Grid pattern */}
        <defs>
          <pattern
            id="grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="currentColor" className="text-muted-foreground/20" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Render edges */}
        {edges.map((edge) => {
          const sourceNode = nodes.find((n) => n.id === edge.source);
          const targetNode = nodes.find((n) => n.id === edge.target);

          if (!sourceNode || !targetNode) return null;

          const startX = sourceNode.position.x + 100;
          const startY = sourceNode.position.y + 30;
          const endX = targetNode.position.x;
          const endY = targetNode.position.y + 30;

          return (
            <g key={edge.id}>
              <line
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke="currentColor"
                strokeWidth="2"
                className="text-primary"
              />
              {edge.animated && (
                <circle r="3" fill="currentColor" className="text-primary">
                  <animateMotion
                    dur="2s"
                    repeatCount="indefinite"
                    path={`M ${startX} ${startY} L ${endX} ${endY}`}
                  />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      {/* Render nodes */}
      <div className="relative h-full w-full">
        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute"
            style={{
              left: node.position.x,
              top: node.position.y,
            }}
            onClick={(e) => handleNodeClick(node.id, e)}
          >
            <Card
              className={`w-[200px] cursor-pointer border-2 transition-colors ${
                selectedNodes.includes(node.id)
                  ? 'border-primary shadow-lg'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="p-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-primary">
                    {node.type[0].toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{node.name}</div>
                    <div className="text-xs text-muted-foreground">{node.type}</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <p className="text-sm">{'No nodes in workflow'}</p>
            <p className="text-xs">{'Click "Add Node" to get started'}</p>
          </div>
        </div>
      )}
    </Card>
  );
}
