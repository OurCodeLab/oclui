import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SolidHome, SolidBell, SolidHeart, OutlineHome, OutlineBell, OutlineHeart } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Icons/Icon Pack',
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj

export const Solid: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <SolidHome className="w-8 h-8" />
      <SolidBell className="w-8 h-8" />
      <SolidHeart className="w-8 h-8 text-destructive" />
    </div>
  ),
}

export const Outline: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <OutlineHome className="w-8 h-8" />
      <OutlineBell className="w-8 h-8" />
      <OutlineHeart className="w-8 h-8" />
    </div>
  ),
}
