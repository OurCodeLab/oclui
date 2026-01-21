import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { RadioGroup, Radio, NumberField, Stepper, TreeView } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Forms/Extras',
  parameters: { layout: 'padded' },
}

export default meta

export const Radios: Story = {
  render: () => (
    <RadioGroup defaultValue="apple" className="space-y-2">
      <Radio value="apple" label="Apple" />
      <Radio value="banana" label="Banana" />
      <Radio value="cherry" label="Cherry" />
    </RadioGroup>
  ),
}

export const NumbersAndStepper: Story = {
  render: () => (
    <div className="space-y-6 max-w-md">
      <NumberField min={0} max={100} step={1} defaultValue={10} />
      <Stepper steps={["Start","Middle","End"]} />
    </div>
  ),
}

export const Tree: Story = {
  render: () => (
    <TreeView data={[{id:'1', label:'Root', children:[{id:'1-1', label:'Child 1'},{id:'1-2', label:'Child 2', children:[{id:'1-2-1', label:'Grandchild'}]}]}]} />
  ),
}
