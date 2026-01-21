import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Slider } from '@ourcodelab/oclui'

const meta: Meta<typeof Slider> = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Slider>

export const Default: Story = {
  args: {
    defaultValue: 50,
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Volume',
    defaultValue: 75,
    showValue: true,
  },
}

export const CustomRange: Story = {
  args: {
    label: 'Price',
    min: 0,
    max: 1000,
    step: 10,
    defaultValue: 500,
    showValue: true,
    formatValue: (value) => `$${value}`,
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    defaultValue: 30,
    disabled: true,
  },
}
