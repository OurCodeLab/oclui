import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { BackToTop } from '@oclui/react'

const meta: Meta = {
  title: 'Utilities/BackToTop',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div style={{ height: 1200 }}>
      <p className="p-6">Scroll down and a BackToTop button will appear (visual test).</p>
      <BackToTop />
    </div>
  ),
}
