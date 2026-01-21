import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { CodeSnippet } from '@ourcodelab/oclui'

const meta: Meta<typeof CodeSnippet> = {
  title: 'Components/CodeSnippet',
  component: CodeSnippet,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof CodeSnippet>

export const Default: Story = {
  args: {
    code: `const greeting = 'Hello, World!';
console.log(greeting);`,
    language: 'javascript',
  },
}

export const WithFilename: Story = {
  args: {
    code: `import { Button } from '@oclui/react'

export function App() {
  return (
    <Button onClick={() => alert('Clicked!')}>
      Click me
    </Button>
  )
}`,
    filename: 'App.tsx',
    language: 'tsx',
  },
}

export const WithHighlightedLines: Story = {
  args: {
    code: `function calculateTotal(items) {
  let total = 0;
  for (const item of items) {
    total += item.price * item.quantity;
  }
  return total;
}`,
    language: 'javascript',
    highlightLines: [3, 4],
  },
}

export const WithoutLineNumbers: Story = {
  args: {
    code: `npm install @ourcodelab/oclui`, 
    showLineNumbers: false,
  },
}
