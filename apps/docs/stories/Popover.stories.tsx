import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Popover, Button } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Popover',
  parameters: { docs: { description: { component: 'Popover with accessible keyboard handling: Escape to close, click outside to close.' } } }
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <Popover>
        <Popover.Trigger asChild>
          <Button>Open Popover</Button>
        </Popover.Trigger>
        <Popover.Content className="p-4">This is popover content.</Popover.Content>
      </Popover>
    </div>
  ),
}
