import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Switch } from '@ourcodelab/oclui'

const meta: Meta<typeof Switch> = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Switch>

export const Default: Story = {
  args: {},
}

export const WithLabel: Story = {
  args: {
    label: 'Airplane Mode',
  },
}

export const WithDescription: Story = {
  args: {
    label: 'Dark Mode',
    description: 'Enable dark mode for the application',
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Switch size="sm" label="Small" />
      <Switch size="default" label="Default" />
      <Switch size="lg" label="Large" />
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    disabled: true,
  },
}
