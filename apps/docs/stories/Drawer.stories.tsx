import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Drawer, Button } from '@ourcodelab/oclui'

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Drawer>

const DrawerDemo = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Drawer Title"
        description="This is a drawer description."
      >
        <p>Drawer content goes here.</p>
      </Drawer>
    </>
  )
}

export const Default: Story = {
  render: () => <DrawerDemo />,
}

const SidesDemo = () => {
  const [side, setSide] = useState<'left' | 'right' | 'top' | 'bottom'>('right')
  const [open, setOpen] = useState(false)

  return (
    <div className="flex gap-2">
      {(['left', 'right', 'top', 'bottom'] as const).map((s) => (
        <Button
          key={s}
          variant="outline"
          onClick={() => {
            setSide(s)
            setOpen(true)
          }}
        >
          {s}
        </Button>
      ))}
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title={`${side} Drawer`}
      >
        <p>This drawer opens from the {side}.</p>
      </Drawer>
    </div>
  )
}

export const Sides: Story = {
  render: () => <SidesDemo />,
}
