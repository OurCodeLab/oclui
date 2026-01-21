import React from 'react'
import { Progress } from '@ourcodelab/oclui'

export default {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
}

export const Default = {
  args: {
    value: 60,
  },
} 

export const WithLabel = {
  args: {
    value: 75,
    showLabel: true,
  },
} 

export const Sizes = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Progress value={60} size="sm" />
      <Progress value={60} size="default" />
      <Progress value={60} size="lg" />
      <Progress value={60} size="xl" />
    </div>
  ),
} 

export const Variants = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <Progress value={60} variant="default" />
      <Progress value={60} variant="success" />
      <Progress value={60} variant="warning" />
      <Progress value={60} variant="destructive" />
      <Progress value={60} variant="info" />
    </div>
  ),
} 

export const Striped = {
  args: {
    value: 60,
    striped: true,
  },
} 

export const Animated = {
  args: {
    value: 60,
    striped: true,
    animated: true,
  },
} 
