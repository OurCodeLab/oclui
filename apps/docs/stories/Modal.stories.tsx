import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Modal, Button } from '@ourcodelab/oclui'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg', 'xl', 'full'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Modal>

const ModalDemo = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Modal Title"
        description="This is a description of the modal content."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Confirm</Button>
          </>
        }
      >
        <p>
          This is the modal content. You can put any content here, including
          forms, images, or other components.
        </p>
      </Modal>
    </>
  )
}

export const Default: Story = {
  render: () => <ModalDemo />,
}

const SizesDemo = () => {
  const [size, setSize] = useState<'sm' | 'default' | 'lg' | 'xl' | 'full'>('default')
  const [open, setOpen] = useState(false)

  return (
    <div className="flex gap-2">
      {(['sm', 'default', 'lg', 'xl', 'full'] as const).map((s) => (
        <Button
          key={s}
          variant="outline"
          onClick={() => {
            setSize(s)
            setOpen(true)
          }}
        >
          {s}
        </Button>
      ))}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`${size} Modal`}
        size={size}
      >
        <p>This is a {size} size modal.</p>
      </Modal>
    </div>
  )
}

export const Sizes: Story = {
  render: () => <SizesDemo />,
}
