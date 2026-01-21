import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Avatar, AvatarGroup } from '@ourcodelab/oclui'

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Avatar>

export const Default: Story = {
  args: {
    src: 'https://i.pravatar.cc/150?img=1',
    alt: 'User',
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar size="xs" src="https://i.pravatar.cc/150?img=1" alt="User" />
      <Avatar size="sm" src="https://i.pravatar.cc/150?img=2" alt="User" />
      <Avatar size="default" src="https://i.pravatar.cc/150?img=3" alt="User" />
      <Avatar size="lg" src="https://i.pravatar.cc/150?img=4" alt="User" />
      <Avatar size="xl" src="https://i.pravatar.cc/150?img=5" alt="User" />
      <Avatar size="2xl" src="https://i.pravatar.cc/150?img=6" alt="User" />
    </div>
  ),
}

export const Fallback: Story = {
  args: {
    alt: 'John Doe',
    fallback: 'JD',
  },
}

export const WithStatus: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar src="https://i.pravatar.cc/150?img=1" alt="User" status="online" />
      <Avatar src="https://i.pravatar.cc/150?img=2" alt="User" status="offline" />
      <Avatar src="https://i.pravatar.cc/150?img=3" alt="User" status="away" />
      <Avatar src="https://i.pravatar.cc/150?img=4" alt="User" status="busy" />
    </div>
  ),
}

export const Group: Story = {
  render: () => (
    <AvatarGroup max={3}>
      <Avatar src="https://i.pravatar.cc/150?img=1" alt="User 1" />
      <Avatar src="https://i.pravatar.cc/150?img=2" alt="User 2" />
      <Avatar src="https://i.pravatar.cc/150?img=3" alt="User 3" />
      <Avatar src="https://i.pravatar.cc/150?img=4" alt="User 4" />
      <Avatar src="https://i.pravatar.cc/150?img=5" alt="User 5" />
    </AvatarGroup>
  ),
}

export const GroupSideBySide: Story = {
  render: () => (
    <AvatarGroup overlap={false}>
      <Avatar src="https://i.pravatar.cc/150?img=1" alt="User 1" />
      <Avatar src="https://i.pravatar.cc/150?img=2" alt="User 2" />
      <Avatar src="https://i.pravatar.cc/150?img=3" alt="User 3" />
    </AvatarGroup>
  ),
}
