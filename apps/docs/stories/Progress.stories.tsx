import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Progress } from '@oclui/react'

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Progress>

export const Default: Story = {
  args: {
    value: 60,
  },
}

export const WithLabel: Story = {
  args: {
    value: 75,
    showLabel: true,
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Progress value={60} size="sm" />
      <Progress value={60} size="default" />
      <Progress value={60} size="lg" />
      <Progress value={60} size="xl" />
    </div>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Progress value={60} variant="default" />
      <Progress value={60} variant="success" />
      <Progress value={60} variant="warning" />
      <Progress value={60} variant="destructive" />
      <Progress value={60} variant="info" />
    </div>
  ),
}

export const Striped: Story = {
  args: {
    value: 60,
    striped: true,
  },
}

export const Animated: Story = {
  args: {
    value: 60,
    striped: true,
    animated: true,
  },
}
