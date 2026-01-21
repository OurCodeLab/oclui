import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SearchBar } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/SearchBar',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="p-6">
      <SearchBar onSearch={(q) => console.log('Search:', q)} />
    </div>
  ),
}
