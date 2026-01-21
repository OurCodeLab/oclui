import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Header, Button, Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbList } from '@oclui/react'

const meta: Meta<typeof Header> = {
  title: 'Layout/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Header>

export const Default: Story = {
  render: () => (
    <Header>
      <Header.Title>Page Title</Header.Title>
      <Header.Description>
        This is a description of the page content.
      </Header.Description>
    </Header>
  ),
}

export const WithActions: Story = {
  render: () => (
    <Header>
      <Header.Title>Dashboard</Header.Title>
      <Header.Description>
        Manage your account and view analytics.
      </Header.Description>
      <Header.Actions>
        <Button variant="outline">Export</Button>
        <Button>Create New</Button>
      </Header.Actions>
    </Header>
  ),
}

export const WithBreadcrumb: Story = {
  render: () => (
    <Header>
      <Header.Breadcrumb>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Products</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink>Edit</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Header.Breadcrumb>
      <Header.Title as="h2">Edit Product</Header.Title>
      <Header.Description>
        Update product information and settings.
      </Header.Description>
    </Header>
  ),
}

export const Primary: Story = {
  render: () => (
    <Header variant="primary" size="lg">
      <Header.Title>Welcome Back!</Header.Title>
      <Header.Description className="text-primary-foreground/80">
        Your dashboard is ready for you.
      </Header.Description>
      <Header.Actions>
        <Button variant="secondary">Get Started</Button>
      </Header.Actions>
    </Header>
  ),
}

export const Gradient: Story = {
  render: () => (
    <Header variant="gradient" size="xl">
      <Header.Title>Beautiful Gradient Header</Header.Title>
      <Header.Description className="text-primary-foreground/80">
        A stunning gradient background for hero sections.
      </Header.Description>
      <Header.Actions>
        <Button variant="secondary">Learn More</Button>
        <Button variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
          Contact Us
        </Button>
      </Header.Actions>
    </Header>
  ),
}

export const Sticky: Story = {
  render: () => (
    <div>
      <Header sticky blur>
        <div className="flex items-center justify-between">
          <Header.Title as="h3" className="text-lg">Sticky Header</Header.Title>
          <Button size="sm">Action</Button>
        </div>
      </Header>
      <div className="p-6 space-y-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <p key={i} className="text-muted-foreground">
            Scroll down to see the sticky header in action. Lorem ipsum dolor sit amet,
            consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
          </p>
        ))}
      </div>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <Header size="sm" variant="filled">
        <Header.Title as="h4">Small Header</Header.Title>
      </Header>
      <Header size="default" variant="filled">
        <Header.Title as="h3">Default Header</Header.Title>
      </Header>
      <Header size="lg" variant="filled">
        <Header.Title as="h2">Large Header</Header.Title>
      </Header>
      <Header size="xl" variant="filled">
        <Header.Title>Extra Large Header</Header.Title>
      </Header>
    </div>
  ),
}
