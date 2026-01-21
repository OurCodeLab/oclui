import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Notification } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Notification',
  parameters: { layout: 'padded', docs: { description: { component: 'Inline notification component with variants.' } } },
  argTypes: { variant: { control: 'select', options: ['default','success','destructive','warning','info'] } }
}

export default meta
type Story = StoryObj

export const Variants: Story = {
  render: () => (
    <div className="space-y-3 max-w-sm">
      <Notification title="Info" description="General information" />
      <Notification title="Success" description="Everything worked" variant="success" />
      <Notification title="Warning" description="Be careful" variant="warning" />
      <Notification title="Error" description="There was an error" variant="destructive" />
    </div>
  ),
}
