import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Pagination } from '@ourcodelab/oclui'

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Pagination>

const PaginationDemo = () => {
  const [page, setPage] = useState(1)
  return (
    <div>
      <Pagination
        currentPage={page}
        totalPages={10}
        onPageChange={setPage}
      />
      <p className="mt-4 text-sm text-muted-foreground">Current page: {page}</p>
    </div>
  )
}

export const Default: Story = {
  render: () => <PaginationDemo />,
}

export const WithSiblings: Story = {
  args: {
    currentPage: 5,
    totalPages: 20,
    siblingCount: 2,
  },
}

export const Simple: Story = {
  args: {
    currentPage: 3,
    totalPages: 10,
    showFirstLast: false,
  },
}
