import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Dropdown, Button } from '@ourcodelab/oclui'

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Dropdown>

export const Default: Story = {
  render: () => (
    <Dropdown
      trigger={<Button>Open Menu</Button>}
      items={[
        { id: 'profile', label: 'Profile', onClick: () => console.log('Profile') },
        { id: 'settings', label: 'Settings', onClick: () => console.log('Settings') },
        { id: 'divider', label: '', divider: true },
        { id: 'logout', label: 'Logout', danger: true, onClick: () => console.log('Logout') },
      ]}
    />
  ),
}

export const WithIcons: Story = {
  render: () => (
    <Dropdown
      trigger={<Button>Actions</Button>}
      items={[
        {
          id: 'edit',
          label: 'Edit',
          icon: (
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          ),
          onClick: () => console.log('Edit'),
        },
        {
          id: 'copy',
          label: 'Copy',
          icon: (
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          ),
          onClick: () => console.log('Copy'),
        },
        { id: 'divider', label: '', divider: true },
        {
          id: 'delete',
          label: 'Delete',
          danger: true,
          icon: (
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          ),
          onClick: () => console.log('Delete'),
        },
      ]}
    />
  ),
}
