import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Steps } from '@ourcodelab/oclui'

const meta: Meta<typeof Steps> = {
  title: 'Components/Steps',
  component: Steps,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Steps>

export const Default: Story = {
  args: {
    current: 1,
    items: [
      { title: 'Step 1', description: 'Account details' },
      { title: 'Step 2', description: 'Personal info' },
      { title: 'Step 3', description: 'Confirmation' },
    ],
  },
}

export const Vertical: Story = {
  args: {
    current: 1,
    orientation: 'vertical',
    items: [
      { title: 'Sign Up', description: 'Create your account' },
      { title: 'Verify Email', description: 'Check your inbox' },
      { title: 'Complete Profile', description: 'Add your details' },
      { title: 'Get Started', description: 'Start using the app' },
    ],
  },
}

export const Clickable: Story = {
  args: {
    current: 1,
    clickable: true,
    onChange: (step: number) => console.log('Changed to step:', step),
    items: [
      { title: 'Cart' },
      { title: 'Shipping' },
      { title: 'Payment' },
      { title: 'Review' },
    ],
  },
}
