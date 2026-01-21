import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Select } from '@ourcodelab/oclui'

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {
  args: {
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'orange', label: 'Orange' },
    ],
    placeholder: 'Select a fruit',
  },
}

export const WithDisabledOptions: Story = {
  args: {
    options: [
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2', disabled: true },
      { value: 'option3', label: 'Option 3' },
    ],
    placeholder: 'Select an option',
  },
}

export const Disabled: Story = {
  args: {
    options: [
      { value: 'option1', label: 'Option 1' },
    ],
    placeholder: 'Disabled select',
    disabled: true,
  },
}

export const Searchable: Story = {
  args: {
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'cherry', label: 'Cherry' },
      { value: 'date', label: 'Date' },
      { value: 'elderberry', label: 'Elderberry' },
      { value: 'fig', label: 'Fig' },
      { value: 'grape', label: 'Grape' },
      { value: 'honeydew', label: 'Honeydew' },
    ],
    placeholder: 'Search fruits...',
    searchable: true,
  },
}

export const ControlledSearchable: Story = {
  render: () => {
    const [value, setValue] = React.useState('')
    return (
      <div className="space-y-4">
        <Select placeholder="Pick a fruit" options={[
          { value: 'apple', label: 'Apple' },
          { value: 'banana', label: 'Banana' },
          { value: 'cherry', label: 'Cherry' },
          { value: 'date', label: 'Date' },
          { value: 'elderberry', label: 'Elderberry' },
        ]} searchable value={value} onChange={(e) => setValue(e.target.value)} />
        <div className="text-sm text-muted-foreground">Selected: {value || 'none'}</div>
      </div>
    )
  },
}
