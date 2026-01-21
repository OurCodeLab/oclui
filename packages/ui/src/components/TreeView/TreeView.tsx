import React from 'react'
import { cn } from '../../lib/utils'

export interface TreeNode {
  id: string
  label: string
  children?: TreeNode[]
}

export interface TreeViewProps extends React.HTMLAttributes<HTMLUListElement> {
  data: TreeNode[]
  defaultOpen?: string[]
}

export function TreeView({ data, defaultOpen = [], className, ...props }: TreeViewProps) {
  const [open, setOpen] = React.useState<Record<string, boolean>>(() => {
    const obj: Record<string, boolean> = {}
    defaultOpen.forEach((id) => (obj[id] = true))
    return obj
  })

  const toggle = (id: string) => setOpen((s) => ({ ...s, [id]: !s[id] }))

  const renderNode = (node: TreeNode) => (
    <li key={node.id} className="py-1">
      <div className="flex items-center gap-2">
        {node.children && node.children.length > 0 ? (
          <button type="button" className="w-5 h-5 flex items-center justify-center" onClick={() => toggle(node.id)}>
            {open[node.id] ? '▾' : '▸'}
          </button>
        ) : <span className="w-5" />}
        <span>{node.label}</span>
      </div>
      {node.children && open[node.id] && (
        <ul className="pl-6 mt-1">
          {node.children.map(renderNode)}
        </ul>
      )}
    </li>
  )

  return (
    <ul className={cn('list-none p-0', className)} {...props}>
      {data.map(renderNode)}
    </ul>
  )
}

export default TreeView