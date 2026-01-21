import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { InfiniteScroll } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Utilities/Infinite Scroll',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="max-w-md">
      <InfiniteScroll
        loadMore={async () => {
          await new Promise((r) => setTimeout(r, 500))
          return Array.from({ length: 10 }).map((_, i) => `Item ${i}`)
        }}
        renderItem={(it: any) => <div className="p-2 border-b">{it}</div>}
      />
    </div>
  ),
}
