import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { FAB } from '@ourcodelab/oclui'

const meta: Meta<typeof FAB> = {
  title: 'Components/FAB',
  component: FAB,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof FAB>

const PlusIcon = () => (
  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
)

export const Default: Story = {
  args: {
    icon: <PlusIcon />,
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <FAB size="sm" icon={<PlusIcon />} />
      <FAB size="default" icon={<PlusIcon />} />
      <FAB size="lg" icon={<PlusIcon />} />
    </div>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <FAB variant="default" icon={<PlusIcon />} />
      <FAB variant="secondary" icon={<PlusIcon />} />
      <FAB variant="destructive" icon={<PlusIcon />} />
      <FAB variant="success" icon={<PlusIcon />} />
    </div>
  ),
}

export const Extended: Story = {
  args: {
    icon: <PlusIcon />,
    label: 'Add Item',
    extended: true,
  },
}
