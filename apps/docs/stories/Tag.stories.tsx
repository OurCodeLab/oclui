import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Tag } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Tag',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="flex gap-2 items-center">
      <Tag>Default</Tag>
      <Tag variant="destructive">Destructive</Tag>
      <Tag variant="success">Success</Tag>
    </div>
  ),
}
