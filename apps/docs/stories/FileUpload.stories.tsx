import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { FileUpload } from '@oclui/react'

const meta: Meta = {
  title: 'Components/File Upload',
}

export default meta
type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="p-6 max-w-md">
      <FileUpload onChange={(files) => console.log('files:', files)} />
    </div>
  ),
}
