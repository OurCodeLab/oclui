import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import * as Icons from '@oclui/react'

const meta: Meta = {
  title: 'Icons/All Icons',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const All: Story = {
  render: () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {Object.entries(Icons)
        .filter(([name]) => name.toLowerCase().includes('icon') || /solid|outline/i.test(name))
        .map(([name, Comp]) => (
          <div key={name} className="flex items-center gap-3 p-2 border rounded">
            <div className="w-8 h-8 text-foreground">
              {/* @ts-ignore */}
              <Comp className="w-8 h-8" />
            </div>
            <div className="text-xs text-muted-foreground">{name}</div>
          </div>
        ))}
    </div>
  ),
}
