"use client";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
export type FileNode = { name: string; children?: FileNode[] };
function Node({ node, depth }: { node: FileNode; depth: number }) { return node.children ? <Collapsible defaultOpen><CollapsibleTrigger className="flex items-center gap-2 py-1 text-sm"><span aria-hidden="true">⌄</span>{node.name}</CollapsibleTrigger><CollapsibleContent className="ms-4 border-s ps-3">{node.children.map(child => <Node key={child.name} node={child} depth={depth + 1} />)}</CollapsibleContent></Collapsible> : <Button variant="ghost" size="sm" className="justify-start font-normal" style={{ marginInlineStart: depth * 4 }}>{node.name}</Button>; }
export function FileTree({ files, label = "Files" }: { files: FileNode[]; label?: string }) { return <nav aria-label={label} className="rounded-md border p-2">{files.map(node => <Node key={node.name} node={node} depth={0} />)}</nav>; }
