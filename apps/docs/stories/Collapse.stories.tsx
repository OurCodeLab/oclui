import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Collapse } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Collapse',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="max-w-md">
      <Collapse summary="More details">
        <p className="p-4">This is the expanded content inside the collapse component.</p>
      </Collapse>
    </div>
  ),
}
