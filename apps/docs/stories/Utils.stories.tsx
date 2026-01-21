import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Divider } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Utilities/Divider',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const Horizontal: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <div>Above</div>
      <Divider />
      <div>Below</div>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div style={{height:200}} className="flex items-center gap-4">
      <div>Left</div>
      <Divider vertical />
      <div>Right</div>
    </div>
  ),
}
