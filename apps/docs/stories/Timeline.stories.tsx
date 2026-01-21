import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Timeline } from '@ourcodelab/oclui'

const meta: Meta<typeof Timeline> = {
  title: 'Components/Timeline',
  component: Timeline,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Timeline>

const dateObj: Date = new Date()

export const Default: Story = {
  args: {
    items: [
      {
        title: 'Application Submitted',
        description: 'Your application has been received.',
        date: new Date(dateObj.setDate(15)).toLocaleString(), 
      },
      {
        title: 'Under Review',
        description: 'Our team is reviewing your application.',
        date: new Date(dateObj.setDate(18)).toLocaleString(),
      },
      {
        title: 'Interview Scheduled',
        description: 'Please check your email for details.',
        date: new Date(dateObj.setDate(21)).toLocaleString(),
      },
    ],
  },
}

export const Variants: Story = {
  render: () => (
    <div className="flex gap-8">
      <div>
        <h3 className="text-sm font-medium mb-4">Default</h3>
        <Timeline
          variant="default"
          items={[
            { title: 'Step 1', description: 'First step' },
            { title: 'Step 2', description: 'Second step' },
            { title: 'Step 3', description: 'Third step' },
          ]}
        />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-4">Success</h3>
        <Timeline
          variant="success"
          items={[
            { title: 'Completed', description: 'Task done' },
            { title: 'Verified', description: 'All checks passed' },
          ]}
        />
      </div>
    </div>
  ),
}

export const Alternate: Story = {
  args: {
    position: 'alternate',
    items: [
      { title: '2020', description: 'Company founded' },
      { title: '2021', description: 'First product launch' },
      { title: '2022', description: 'Series A funding' },
      { title: '2023', description: 'International expansion' },
    ],
  },
}
