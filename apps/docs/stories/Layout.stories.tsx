import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Layout } from '@ourcodelab/oclui'
import { HiChartBar as ChartBarIcon, HiUserGroup as UsersIcon, HiCube as BoxIcon, HiChartBar as ChartLineIcon, HiCog as SettingsIcon } from 'react-icons/hi' 

const meta: Meta<typeof Layout> = {
  title: 'Layout/Layout',
  component: Layout,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Layout>

export const Default: Story = {
  render: () => (
    <Layout className="min-h-[400px]">
      <Layout.Main>
        <h1 className="text-2xl font-bold">Main Content</h1>
        <p className="mt-2 text-muted-foreground">
          This is the main content area of the layout.
        </p>
      </Layout.Main>
    </Layout>
  ),
}

export const WithSidebar: Story = {
  render: () => (
    <Layout className="min-h-[400px]">
      <Layout.Container>
        <Layout.Sidebar>
          <div className="p-4">
            <h3 className="font-semibold mb-4">Sidebar</h3>
            <nav className="space-y-2">
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-muted">Dashboard</a>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-muted">Settings</a>
              <a href="#" className="block px-3 py-2 rounded-md hover:bg-muted">Profile</a>
            </nav>
          </div>
        </Layout.Sidebar>
        <Layout.Main>
          <h1 className="text-2xl font-bold">Main Content</h1>
          <p className="mt-2 text-muted-foreground">
            Layout with a left sidebar navigation.
          </p>
        </Layout.Main>
      </Layout.Container>
    </Layout>
  ),
}

export const WithHeaderAndFooter: Story = {
  render: () => (
    <Layout className="min-h-[500px] flex flex-col">
      <div className="h-14 border-b border-border bg-background flex items-center px-6">
        <span className="font-bold">Header</span>
      </div>
      <Layout.Container direction="column" className="flex-1">
        <Layout.Main>
          <h1 className="text-2xl font-bold">Main Content</h1>
          <p className="mt-2 text-muted-foreground">
            Full layout with header, main content, and footer.
          </p>
        </Layout.Main>
      </Layout.Container>
      <Layout.Footer>
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Your Company. All rights reserved.
        </p>
      </Layout.Footer>
    </Layout>
  ),
}

export const AdminDashboard: Story = {
  render: () => (
    <Layout className="min-h-[500px] flex flex-col">
      {/* Header */}
      <div className="h-14 border-b border-border bg-background flex items-center justify-between px-6">
        <span className="font-bold">Admin Dashboard</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">admin@example.com</span>
        </div>
      </div>
      
      {/* Body */}
      <Layout.Container className="flex-1">
        <Layout.Sidebar width="sm">
          <nav className="p-4 space-y-1">
            <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md bg-primary/10 text-primary">
              <span className="flex items-center gap-2"><ChartBarIcon className="w-4 h-4" />Dashboard</span>
            </a>
            <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted">
              <span className="flex items-center gap-2"><UsersIcon className="w-4 h-4" />Users</span>
            </a>
            <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted">
              <span className="flex items-center gap-2"><BoxIcon className="w-4 h-4" />Products</span>
            </a>
            <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted">
              <span className="flex items-center gap-2"><ChartLineIcon className="w-4 h-4" />Analytics</span>
            </a>
            <a href="#" className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-muted">
              <span className="flex items-center gap-2"><SettingsIcon className="w-4 h-4" />Settings</span>
            </a>
          </nav>
        </Layout.Sidebar>
        
        <Layout.Main maxWidth="full" className="bg-muted/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-card p-4 rounded-lg border border-border">
              <h3 className="text-sm text-muted-foreground">Total Users</h3>
              <p className="text-2xl font-bold">12,345</p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <h3 className="text-sm text-muted-foreground">Revenue</h3>
              <p className="text-2xl font-bold">$54,321</p>
            </div>
            <div className="bg-card p-4 rounded-lg border border-border">
              <h3 className="text-sm text-muted-foreground">Active Sessions</h3>
              <p className="text-2xl font-bold">1,234</p>
            </div>
          </div>
          
          <div className="bg-card p-4 rounded-lg border border-border">
            <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
            <p className="text-muted-foreground">Activity feed will appear here...</p>
          </div>
        </Layout.Main>
      </Layout.Container>
    </Layout>
  ),
}

export const CollapsedSidebar: Story = {
  render: () => (
    <Layout className="min-h-[400px]">
      <Layout.Container>
        <Layout.Sidebar collapsed>
          <div className="p-2 space-y-2">
            <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center"><ChartBarIcon className="w-5 h-5" /></div>
            <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center"><UsersIcon className="w-5 h-5" /></div>
            <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center"><BoxIcon className="w-5 h-5" /></div>
            <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center"><SettingsIcon className="w-5 h-5" /></div>
          </div>
        </Layout.Sidebar>
        <Layout.Main>
          <h1 className="text-2xl font-bold">Collapsed Sidebar</h1>
          <p className="mt-2 text-muted-foreground">
            The sidebar is collapsed showing only icons.
          </p>
        </Layout.Main>
      </Layout.Container>
    </Layout>
  ),
}
