import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ImageGallery } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Image Gallery',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="max-w-2xl">
      <ImageGallery images={[
        { id: '1', src: 'https://picsum.photos/seed/1/800/400', alt: 'One' },
        { id: '2', src: 'https://picsum.photos/seed/2/800/400', alt: 'Two' },
      ]} />
    </div>
  ),
}
