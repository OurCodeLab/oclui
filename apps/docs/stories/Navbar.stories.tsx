import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Navbar, NavLink, ResponsiveNavbar, Button, Avatar } from '@ourcodelab/oclui'

const meta: Meta<typeof Navbar> = {
  title: 'Navigation/Navbar',
  component: Navbar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Navbar>

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold">
      O
    </div>
    <span className="font-bold text-lg">OCLUI</span>
  </div>
)

export const Default: Story = {
  render: () => (
    <Navbar
      logo={<Logo />}
      rightContent={
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">Sign In</Button>
          <Button size="sm">Sign Up</Button>
        </div>
      }
    >
      <NavLink href="#" active>Home</NavLink>
      <NavLink href="#">Products</NavLink>
      <NavLink href="#">Pricing</NavLink>
      <NavLink href="#">About</NavLink>
    </Navbar>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="space-y-4">
      <Navbar variant="default" logo={<span className="font-bold">Default</span>}>
        <NavLink href="#">Link 1</NavLink>
        <NavLink href="#">Link 2</NavLink>
      </Navbar>
      
      <Navbar variant="filled" logo={<span className="font-bold">Filled</span>}>
        <NavLink href="#">Link 1</NavLink>
        <NavLink href="#">Link 2</NavLink>
      </Navbar>
      
      <Navbar variant="elevated" logo={<span className="font-bold">Elevated</span>}>
        <NavLink href="#">Link 1</NavLink>
        <NavLink href="#">Link 2</NavLink>
      </Navbar>
      
      <Navbar variant="primary" logo={<span className="font-bold">Primary</span>}>
        <NavLink href="#" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">Link 1</NavLink>
        <NavLink href="#" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">Link 2</NavLink>
      </Navbar>
      
      <Navbar variant="gradient" logo={<span className="font-bold">Gradient</span>}>
        <NavLink href="#" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">Link 1</NavLink>
        <NavLink href="#" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">Link 2</NavLink>
      </Navbar>
      
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4">
        <Navbar variant="blur" logo={<span className="font-bold">Blur</span>}>
          <NavLink href="#">Link 1</NavLink>
          <NavLink href="#">Link 2</NavLink>
        </Navbar>
      </div>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <Navbar size="sm" logo={<span className="font-bold">Small</span>}>
        <NavLink href="#">Link</NavLink>
      </Navbar>
      
      <Navbar size="default" logo={<span className="font-bold">Default</span>}>
        <NavLink href="#">Link</NavLink>
      </Navbar>
      
      <Navbar size="lg" logo={<span className="font-bold">Large</span>}>
        <NavLink href="#">Link</NavLink>
      </Navbar>
      
      <Navbar size="xl" logo={<span className="font-bold">Extra Large</span>}>
        <NavLink href="#">Link</NavLink>
      </Navbar>
    </div>
  ),
}

export const WithDivider: Story = {
  render: () => (
    <Navbar
      logo={<Logo />}
      rightContent={
        <div className="flex items-center gap-2">
          <Avatar size="sm" fallback="JD" />
        </div>
      }
    >
      <NavLink href="#" active>Dashboard</NavLink>
      <NavLink href="#">Projects</NavLink>
      <Navbar.Divider />
      <NavLink href="#">Settings</NavLink>
      <NavLink href="#">Help</NavLink>
    </Navbar>
  ),
}

export const Responsive: Story = {
  render: () => (
    <ResponsiveNavbar
      logo={
        <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-primary-foreground font-bold">
          O
        </div>
      }
      brandName="OCLUI"
      brandHref="#"
      rightContent={
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">Sign In</Button>
          <Button size="sm">Get Started</Button>
        </div>
      }
    >
      <NavLink href="#" active>Home</NavLink>
      <NavLink href="#">Features</NavLink>
      <NavLink href="#">Pricing</NavLink>
      <NavLink href="#">Docs</NavLink>
      <NavLink href="#">Blog</NavLink>
    </ResponsiveNavbar>
  ),
}

export const ResponsiveVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <ResponsiveNavbar
        variant="primary"
        brandName="Primary Nav"
        rightContent={<Button variant="secondary" size="sm">Action</Button>}
      >
        <NavLink href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Link 1</NavLink>
        <NavLink href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Link 2</NavLink>
      </ResponsiveNavbar>
      
      <ResponsiveNavbar
        variant="elevated"
        brandName="Elevated Nav"
        sticky
        rightContent={<Button size="sm">Action</Button>}
      >
        <NavLink href="#">Link 1</NavLink>
        <NavLink href="#">Link 2</NavLink>
        <NavLink href="#">Link 3</NavLink>
      </ResponsiveNavbar>
    </div>
  ),
}

export const Sticky: Story = {
  render: () => (
    <div className="h-[400px] overflow-auto">
      <Navbar
        sticky
        variant="blur"
        logo={<Logo />}
        rightContent={<Button size="sm">Action</Button>}
      >
        <NavLink href="#" active>Home</NavLink>
        <NavLink href="#">About</NavLink>
        <NavLink href="#">Contact</NavLink>
      </Navbar>
      <div className="p-6 space-y-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <p key={i} className="text-muted-foreground">
            Scroll to see the sticky navbar with blur effect. Lorem ipsum dolor sit amet.
          </p>
        ))}
      </div>
    </div>
  ),
}
