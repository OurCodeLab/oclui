import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { DatePicker, TimePicker, Calendar } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Pickers/Date & Time',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'DatePicker supports single or range selection, side-by-side layout with minimum widths, and the Calendar provides a month/year toggle for quick navigation.'
      }
    }
  },
}

export default meta
type Story = StoryObj

export const DateInteractive: Story = {
  args: { range: false, sideBySide: false, showIcon: true },
  render: (args) => (
    <div className="space-y-4">
      <DatePicker {...args} />
    </div>
  ),
}

export const DateRangeSideBySide: Story = {
  render: () => (
    <div className="space-y-4">
      <DatePicker range sideBySide />
      <div className="text-xs text-muted-foreground mt-2">Accessibility: Use Enter/Space to select dates. Screen readers can read the selected date string in the input. Each calendar is assigned a minimum width when side-by-side to avoid layout squashing.</div>
    </div>
  ),
}

export const Time: Story = {
  render: () => <TimePicker />,
}

export const CalendarView: Story = {
  render: () => <Calendar compact />,
}

export const CalendarWithYearSelector: Story = {
  render: () => (
    <div className="space-y-4">
      <div className="text-sm">Click the month to toggle a year picker, or use the chevrons to move months/decades.</div>
      <Calendar compact />
      <div className="text-xs text-muted-foreground">Note: when rendering calendars side-by-side (range mode), each calendar has a minimum width to prevent squashing.</div>
    </div>
  ),
}
