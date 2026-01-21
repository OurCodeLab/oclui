import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { VideoPlayer, AudioPlayer, ImageViewer } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Media/Players',
  parameters: {
    layout: 'padded',
    docs: { description: { component: 'Media components: VideoPlayer, AudioPlayer, and ImageViewer. Each exposes controllable props and captions where applicable.' } }
  },
}

export default meta

export const Video: Story = {
  render: () => (
    <div className="space-y-4 max-w-xl">
      <VideoPlayer src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" />
      <VideoPlayer src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" poster="https://picsum.photos/seed/video/800/400" />
    </div>
  ),
}

export const Audio: Story = {
  render: () => (
    <div className="space-y-4 max-w-xl">
      <AudioPlayer src="https://interactive-examples.mdn.mozilla.net/media/examples/t-rex-roar.mp3" />
    </div>
  ),
}

export const Image: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <ImageViewer src="https://picsum.photos/seed/sample/800/400" caption="Sample image" />
      <ImageViewer src="https://picsum.photos/seed/sample2/600/400" fit="contain" />
    </div>
  ),
}
