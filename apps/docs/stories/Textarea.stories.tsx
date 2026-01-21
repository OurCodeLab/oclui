import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from '@ourcodelab/oclui'

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  args: {
    placeholder: 'Type your message here...',
  },
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 max-w-md">
      <Textarea variant="default" placeholder="Default" />
      <Textarea variant="filled" placeholder="Filled" />
      <Textarea variant="error" placeholder="Error state" />
      <Textarea variant="success" placeholder="Success state" />
    </div>
  ),
}

export const ResizeOptions: Story = {
  render: () => (
    <div className="flex flex-col gap-4 max-w-md">
      <Textarea resize="none" placeholder="No resize" />
      <Textarea resize="vertical" placeholder="Vertical resize" />
      <Textarea resize="horizontal" placeholder="Horizontal resize" />
      <Textarea resize="both" placeholder="Both directions" />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled textarea',
    disabled: true,
  },
}
