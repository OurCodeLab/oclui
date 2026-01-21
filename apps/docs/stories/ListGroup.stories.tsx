import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ListGroup } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/List Group',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <ListGroup items={[{ id: '1', label: 'First' }, { id: '2', label: 'Second' }]} />
  ),
}
