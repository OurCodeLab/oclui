import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { PasswordStrengthMeter } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Password Strength',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="p-6 max-w-sm">
      <label className="block text-sm mb-2">Password</label>
      <PasswordStrengthMeter value="hunter2" />
    </div>
  ),
}
