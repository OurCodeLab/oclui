import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Chip } from '@ourcodelab/oclui'

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Chip>

export const Default: Story = {
  args: {
    children: 'Chip',
  },
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Chip variant="default">Default</Chip>
      <Chip variant="secondary">Secondary</Chip>
      <Chip variant="outline">Outline</Chip>
      <Chip variant="success">Success</Chip>
      <Chip variant="warning">Warning</Chip>
      <Chip variant="destructive">Destructive</Chip>
      <Chip variant="info">Info</Chip>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Chip size="sm">Small</Chip>
      <Chip size="default">Default</Chip>
      <Chip size="lg">Large</Chip>
    </div>
  ),
}

export const Removable: Story = {
  render: () => (
    <div className="flex gap-2">
      <Chip removable onRemove={() => alert('Removed!')}>React</Chip>
      <Chip removable onRemove={() => alert('Removed!')}>TypeScript</Chip>
      <Chip removable onRemove={() => alert('Removed!')}>Tailwind</Chip>
    </div>
  ),
}

export const Clickable: Story = {
  render: () => (
    <div className="flex gap-2">
      <Chip clickable onClick={() => alert('Clicked!')}>Click me</Chip>
    </div>
  ),
}
