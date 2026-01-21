import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Label } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Label',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="space-y-2">
      <Label>Standard Label</Label>
      <Label className="text-sm text-muted-foreground">Small muted label</Label>
    </div>
  ),
}
