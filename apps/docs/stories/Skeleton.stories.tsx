import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Skeleton, SkeletonText } from '@ourcodelab/oclui'

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Skeleton>

export const Default: Story = {
  args: {
    className: 'h-12 w-full',
  },
}

export const Circle: Story = {
  args: {
    circle: true,
    className: 'h-12 w-12',
  },
}

export const Text: Story = {
  render: () => (
    <div className="space-y-2 max-w-md">
      <SkeletonText lines={3} />
    </div>
  ),
}

export const CardExample: Story = {
  render: () => (
    <div className="flex items-center space-x-4 p-4 border rounded-lg max-w-sm">
      <Skeleton circle className="h-12 w-12" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  ),
}
