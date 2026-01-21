import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Rating } from '@ourcodelab/oclui'

const meta: Meta<typeof Rating> = {
  title: 'Components/Rating',
  component: Rating,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Rating>

export const Default: Story = {
  args: {
    defaultValue: 3,
  },
}

const ControlledDemo = () => {
  const [value, setValue] = useState(3)
  return (
    <div>
      <Rating value={value} onChange={setValue} />
      <p className="mt-2 text-sm text-muted-foreground">Value: {value}</p>
    </div>
  )
}

export const Controlled: Story = {
  render: () => <ControlledDemo />,
}

export const HalfRatings: Story = {
  args: {
    defaultValue: 3.5,
    allowHalf: true,
  },
}

export const ReadOnly: Story = {
  args: {
    value: 4,
    readonly: true,
  },
}

export const CustomMax: Story = {
  args: {
    defaultValue: 7,
    max: 10,
  },
}
