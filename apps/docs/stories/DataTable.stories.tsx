import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { DataTable } from '@ourcodelab/oclui'

const meta: Meta<typeof DataTable> = {
  title: 'Data Display/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof DataTable>

// Sample data
const sampleData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', department: 'Engineering' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active', department: 'Design' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive', department: 'Marketing' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Manager', status: 'Active', department: 'Engineering' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Active', department: 'Sales' },
  { id: 6, name: 'Diana Lee', email: 'diana@example.com', role: 'Admin', status: 'Inactive', department: 'HR' },
  { id: 7, name: 'Edward Chen', email: 'edward@example.com', role: 'User', status: 'Active', department: 'Engineering' },
  { id: 8, name: 'Fiona Garcia', email: 'fiona@example.com', role: 'Manager', status: 'Active', department: 'Design' },
  { id: 9, name: 'George Martinez', email: 'george@example.com', role: 'User', status: 'Active', department: 'Marketing' },
  { id: 10, name: 'Hannah Davis', email: 'hannah@example.com', role: 'User', status: 'Inactive', department: 'Sales' },
  { id: 11, name: 'Ivan Rodriguez', email: 'ivan@example.com', role: 'Admin', status: 'Active', department: 'Engineering' },
  { id: 12, name: 'Julia White', email: 'julia@example.com', role: 'User', status: 'Active', department: 'HR' },
]

const columns = [
  { accessor: 'name', header: 'Name' },
  { accessor: 'email', header: 'Email' },
  { accessor: 'role', header: 'Role' },
  { accessor: 'status', header: 'Status' },
  { accessor: 'department', header: 'Department' },
]

export const Default: Story = {
  args: {
    columns,
    data: sampleData,
  },
}

export const WithPagination: Story = {
  args: {
    columns,
    data: sampleData,
    enablePagination: true,
    pageSizeOptions: [5, 10, 25],
  },
}

export const WithActions: Story = {
  args: {
    columns,
    data: sampleData,
    enableActions: true,
    enablePagination: true,
    tableName: 'users-table',
  },
}

export const WithRowSelection: Story = {
  render: () => {
    const [selectedRows, setSelectedRows] = React.useState<number[]>([])
    
    const handleRowSelect = (id: unknown) => {
      const numId = id as number
      setSelectedRows((prev) =>
        prev.includes(numId) ? prev.filter((r) => r !== numId) : [...prev, numId]
      )
    }
    
    return (
      <DataTable
        columns={columns}
        data={sampleData}
        enableSelection
        selectedRows={selectedRows}
        onRowSelect={handleRowSelect}
        accessorKey="id"
        enablePagination
      />
    )
  },
}

export const WithCustomCellRenderer: Story = {
  args: {
    columns: [
      { accessor: 'name', header: 'Name' },
      { accessor: 'email', header: 'Email' },
      {
        accessor: 'status',
        header: 'Status',
        modifier: (value: unknown) => (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              value === 'Active'
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {value as string}
          </span>
        ),
      },
      { accessor: 'department', header: 'Department' },
    ],
    data: sampleData,
    enableActions: true,
  },
}

export const WithRowActions: Story = {
  args: {
    columns: columns.slice(0, 3),
    data: sampleData.slice(0, 5),
    actions: (row: Record<string, unknown>) => (
      <div className="flex gap-2">
        <button
          className="px-2 py-1 text-xs bg-primary text-primary-foreground rounded hover:bg-primary/90"
          onClick={(e) => {
            e.stopPropagation()
            alert(`Edit ${row.name}`)
          }}
        >
          Edit
        </button>
        <button
          className="px-2 py-1 text-xs bg-destructive text-destructive-foreground rounded hover:bg-destructive/90"
          onClick={(e) => {
            e.stopPropagation()
            alert(`Delete ${row.name}`)
          }}
        >
          Delete
        </button>
      </div>
    ),
    enableActions: true,
  },
}

export const EmptyState: Story = {
  args: {
    columns,
    data: [],
    placeholder: 'No users found. Add some users to get started.',
    enableActions: true,
  },
}

export const NestedData: Story = {
  args: {
    columns: [
      { accessor: 'user.name', header: 'Name' },
      { accessor: 'user.email', header: 'Email' },
      { accessor: 'company.name', header: 'Company' },
      { accessor: 'company.department', header: 'Department' },
    ],
    data: [
      { user: { name: 'John Doe', email: 'john@example.com' }, company: { name: 'Acme Inc', department: 'Engineering' } },
      { user: { name: 'Jane Smith', email: 'jane@example.com' }, company: { name: 'Tech Corp', department: 'Design' } },
      { user: { name: 'Bob Johnson', email: 'bob@example.com' }, company: { name: 'Startup Ltd', department: 'Marketing' } },
    ],
    enableActions: true,
  },
}

export const FullFeatured: Story = {
  render: () => {
    const [selectedRows, setSelectedRows] = React.useState<number[]>([])
    
    const handleRowSelect = (id: unknown) => {
      const numId = id as number
      setSelectedRows((prev) =>
        prev.includes(numId) ? prev.filter((r) => r !== numId) : [...prev, numId]
      )
    }
    
    return (
      <div className="space-y-4">
        <div className="text-sm text-muted-foreground">
          Selected: {selectedRows.length} row(s)
        </div>
        <DataTable
          columns={[
            { accessor: 'name', header: 'Name' },
            { accessor: 'email', header: 'Email' },
            { accessor: 'role', header: 'Role' },
            {
              accessor: 'status',
              header: 'Status',
              modifier: (value: unknown) => (
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    value === 'Active'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100'
                  }`}
                >
                  {value as string}
                </span>
              ),
            },
            { accessor: 'department', header: 'Department' },
          ]}
          data={sampleData}
          enableActions
          enablePagination
          enableSelection
          selectedRows={selectedRows}
          onRowSelect={handleRowSelect}
          accessorKey="id"
          tableName="full-featured-table"
          actions={(row: Record<string, unknown>) => (
            <button
              className="px-2 py-1 text-xs border border-input rounded hover:bg-muted"
              onClick={(e) => {
                e.stopPropagation()
                alert(`View details for ${row.name}`)
              }}
            >
              View
            </button>
          )}
        />
      </div>
    )
  },
}
