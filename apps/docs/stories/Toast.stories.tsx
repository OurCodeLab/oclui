import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Toast, ToastProvider, useToast, Button } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Components/Toast',
  parameters: { layout: 'padded', docs: { description: { component: 'Toasts for transient messages. Use `ToastProvider` and `useToast()` to programmatically show notifications.' } } },
  argTypes: { variant: { control: 'select', options: ['default','success','destructive','warning','info'] } }
}

export default meta
type Story = StoryObj

const Demo = () => {
  const toast = useToast()
  return (
    <div className="flex gap-2">
      <Button onClick={() => toast.addToast({ title: 'Hello', description: 'This is a toast', variant: 'success' })}>Show Success</Button>
      <Button onClick={() => toast.addToast({ title: 'Oops', description: 'Something went wrong', variant: 'destructive' })}>Show Error</Button>
    </div>
  )
}

export const Default: Story = {
  render: () => (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  ),
}
