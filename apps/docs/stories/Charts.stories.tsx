import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { PieChart, BarChart, LineChart, ScatterChart, RadarChart } from '@oclui/react'

const meta: Meta = {
  title: 'Data Display/Charts',
  parameters: { layout: 'padded' },
}

export default meta

export const Pie: Story = {
  render: () => (
    <div className="space-y-6">
      <PieChart data={[{label:'A', value:30},{label:'B', value:120},{label:'C', value:50}]} size={200} />
      <PieChart data={[{label:'X', value:20, color:'#6EE7B7'},{label:'Y', value:40, color:'#60A5FA'},{label:'Z', value:40, color:'#FBBF24'}]} size={160} innerRadius={30} />
    </div>
  ),
}

export const Bar: Story = {
  render: () => (
    <BarChart data={[{label:'Jan', value:40},{label:'Feb', value:80},{label:'Mar', value:60},{label:'Apr', value:20}]} />
  ),
}

export const Line: Story = {
  render: () => (
    <LineChart data={[{x:0,y:10},{x:1,y:30},{x:2,y:20},{x:3,y:40},{x:4,y:25}]} width={400} height={140} />
  ),
}

export const Scatter: Story = {
  render: () => (
    <ScatterChart data={[{x:1,y:5},{x:2,y:9},{x:3,y:7},{x:4,y:12},{x:5,y:6}]} width={400} height={160} />
  ),
}

export const Radar: Story = {
  render: () => (
    <RadarChart labels={["Speed","Strength","Agility","Endurance","Skill"]} datasets={[{data:[4,3,5,2,4], color:'#60A5FA'},{data:[3,4,2,5,3], color:'#FBBF24'}]} size={260} />
  ),
}
