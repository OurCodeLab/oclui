import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Carousel } from '@ourcodelab/oclui'

const meta: Meta<typeof Carousel> = {
  title: 'Components/Carousel',
  component: Carousel,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Carousel>

export const Default: Story = {
  render: () => (
    <Carousel className="w-full max-w-lg">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="flex h-48 items-center justify-center bg-muted rounded-lg"
        >
          <span className="text-4xl font-semibold">Slide {i}</span>
        </div>
      ))}
    </Carousel>
  ),
}

export const AutoPlay: Story = {
  render: () => (
    <Carousel autoPlay={3000} className="w-full max-w-lg">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex h-48 items-center justify-center rounded-lg"
          style={{ backgroundColor: `hsl(${i * 60}, 70%, 80%)` }}
        >
          <span className="text-2xl font-semibold">Auto Slide {i}</span>
        </div>
      ))}
    </Carousel>
  ),
}

export const WithoutControls: Story = {
  render: () => (
    <Carousel showArrows={false} showDots={false} className="w-full max-w-lg">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex h-48 items-center justify-center bg-primary/20 rounded-lg"
        >
          <span className="text-2xl font-semibold">Slide {i}</span>
        </div>
      ))}
    </Carousel>
  ),
}
