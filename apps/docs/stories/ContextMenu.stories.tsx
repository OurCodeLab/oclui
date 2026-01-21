import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ContextMenu } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Context Menu',
}

export default meta
type Story = StoryObj

export const Simple: Story = {
  render: () => (
    <div className="p-6">
      <ContextMenu items={[{ id: '1', label: 'Action 1' }, { id: '2', label: 'Action 2' }]}>
        <div className="p-6 border rounded">Right-click or click to open context menu</div>
      </ContextMenu>
    </div>
  ),
}
