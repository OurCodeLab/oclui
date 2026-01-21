import React from 'react'
import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { Button, DatePicker, TimePicker, Calendar } from '../src/components'

test('Button snapshot', () => {
  const { container } = render(<Button>Test</Button>)
  expect(container).toMatchSnapshot()
})

test('DatePicker snapshot', () => {
  const { container } = render(<DatePicker />)
  expect(container).toMatchSnapshot()
})

test('TimePicker snapshot', () => {
  const { container } = render(<TimePicker />)
  expect(container).toMatchSnapshot()
})

test('Calendar snapshot', () => {
  const { container } = render(<Calendar />)
  expect(container).toMatchSnapshot()
})

test('DatePicker range side-by-side snapshot', () => {
  const { container } = render(<DatePicker range sideBySide />)
  expect(container).toMatchSnapshot()
})
