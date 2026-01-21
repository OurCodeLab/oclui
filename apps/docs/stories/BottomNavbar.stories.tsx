import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { BottomNavbar } from '@ourcodelab/oclui'
import { HiSignal as SignalIcon, HiCube as BoxIcon } from 'react-icons/hi' 

const meta: Meta<typeof BottomNavbar> = {
  title: 'Navigation/BottomNavbar',
  component: BottomNavbar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof BottomNavbar>

// Icon components
const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
)

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/>
    <path d="m21 21-4.3-4.3"/>
  </svg>
)

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"/>
    <path d="M12 5v14"/>
  </svg>
)

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
  </svg>
)

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="5"/>
    <path d="M20 21a8 8 0 0 0-16 0"/>
  </svg>
)

const BellIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
  </svg>
)

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="21" r="1"/>
    <circle cx="19" cy="21" r="1"/>
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
  </svg>
)

const PhoneContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="relative w-[375px] h-[667px] mx-auto bg-background border-2 border-border rounded-[40px] overflow-hidden shadow-xl">
    {/* Status bar mock */}
    <div className="h-11 bg-background flex items-center justify-between px-6 text-sm">
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <BoxIcon className="w-4 h-4" />
        <BoxIcon className="w-4 h-4" />
        <BoxIcon className="w-4 h-4" />
      </div>
    </div>
    {/* Content */}
    <div className="relative h-[calc(100%-44px)]">
      {children}
    </div>
  </div>
)

export const Default: Story = {
  render: () => (
    <PhoneContainer>
      <div className="h-full pb-16 p-4">
        <h1 className="text-xl font-bold mb-4">Home</h1>
        <p className="text-muted-foreground">This is the home screen content.</p>
      </div>
      <BottomNavbar>
        <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
        <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
        <BottomNavbar.Item icon={<HeartIcon />} label="Favorites" />
        <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
      </BottomNavbar>
    </PhoneContainer>
  ),
}

export const WithBadges: Story = {
  render: () => (
    <PhoneContainer>
      <div className="h-full pb-16 p-4">
        <h1 className="text-xl font-bold mb-4">Notifications</h1>
        <p className="text-muted-foreground">Check the badges on the navigation items.</p>
      </div>
      <BottomNavbar>
        <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
        <BottomNavbar.Item icon={<BellIcon />} label="Alerts" badge={5} />
        <BottomNavbar.Item icon={<CartIcon />} label="Cart" badge={12} />
        <BottomNavbar.Item icon={<UserIcon />} label="Profile" badge />
      </BottomNavbar>
    </PhoneContainer>
  ),
}

export const WithFAB: Story = {
  render: () => (
    <PhoneContainer>
      <div className="h-full pb-16 p-4">
        <h1 className="text-xl font-bold mb-4">Create</h1>
        <p className="text-muted-foreground">Tap the center button to create something new.</p>
      </div>
      <BottomNavbar>
        <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
        <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
        <BottomNavbar.FAB icon={<PlusIcon />} label="Create new" onClick={() => alert('Create new!')} />
        <BottomNavbar.Item icon={<BellIcon />} label="Alerts" />
        <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
      </BottomNavbar>
    </PhoneContainer>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-8 p-8">
      <div className="relative h-48 border rounded-lg overflow-hidden bg-background">
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNavbar variant="default" className="relative">
            <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
            <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
            <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
          </BottomNavbar>
        </div>
        <div className="p-3 text-sm font-medium">Default</div>
      </div>
      
      <div className="relative h-48 border rounded-lg overflow-hidden bg-background">
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNavbar variant="filled" className="relative">
            <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
            <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
            <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
          </BottomNavbar>
        </div>
        <div className="p-3 text-sm font-medium">Filled</div>
      </div>
      
      <div className="relative h-48 border rounded-lg overflow-hidden bg-gradient-to-b from-purple-500 to-pink-500">
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNavbar variant="transparent" className="relative">
            <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
            <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
            <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
          </BottomNavbar>
        </div>
        <div className="p-3 text-sm font-medium text-white">Transparent/Blur</div>
      </div>
      
      <div className="relative h-48 border rounded-lg overflow-hidden bg-background">
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNavbar variant="elevated" className="relative">
            <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
            <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
            <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
          </BottomNavbar>
        </div>
        <div className="p-3 text-sm font-medium">Elevated</div>
      </div>
      
      <div className="relative h-48 border rounded-lg overflow-hidden bg-background col-span-2">
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNavbar variant="primary" className="relative">
            <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
            <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
            <BottomNavbar.Item icon={<HeartIcon />} label="Favorites" />
            <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
          </BottomNavbar>
        </div>
        <div className="p-3 text-sm font-medium">Primary</div>
      </div>
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-8 p-8">
      <div className="relative h-32 border rounded-lg overflow-hidden bg-background">
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNavbar size="sm" className="relative">
            <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
            <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
            <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
          </BottomNavbar>
        </div>
        <div className="p-3 text-sm font-medium">Small (h-14)</div>
      </div>
      
      <div className="relative h-36 border rounded-lg overflow-hidden bg-background">
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNavbar size="default" className="relative">
            <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
            <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
            <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
          </BottomNavbar>
        </div>
        <div className="p-3 text-sm font-medium">Default (h-16)</div>
      </div>
      
      <div className="relative h-40 border rounded-lg overflow-hidden bg-background">
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNavbar size="lg" className="relative">
            <BottomNavbar.Item icon={<HomeIcon />} label="Home" active />
            <BottomNavbar.Item icon={<SearchIcon />} label="Search" />
            <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
          </BottomNavbar>
        </div>
        <div className="p-3 text-sm font-medium">Large (h-20)</div>
      </div>
    </div>
  ),
}

export const EcommerceApp: Story = {
  render: () => (
    <PhoneContainer>
      <div className="h-full pb-16 overflow-auto">
        <div className="p-4">
          <h1 className="text-xl font-bold mb-4">Shop</h1>
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-muted rounded-lg aspect-square flex items-center justify-center">
                <BoxIcon className="w-8 h-8" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNavbar variant="elevated">
        <BottomNavbar.Item icon={<HomeIcon />} label="Shop" active />
        <BottomNavbar.Item icon={<SearchIcon />} label="Explore" />
        <BottomNavbar.Item icon={<CartIcon />} label="Cart" badge={3} />
        <BottomNavbar.Item icon={<HeartIcon />} label="Wishlist" />
        <BottomNavbar.Item icon={<UserIcon />} label="Account" />
      </BottomNavbar>
    </PhoneContainer>
  ),
}

export const SocialApp: Story = {
  render: () => (
    <PhoneContainer>
      <div className="h-full pb-16 overflow-auto">
        <div className="p-4">
          <h1 className="text-xl font-bold mb-4">Feed</h1>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-card rounded-lg border border-border p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-muted" />
                  <div>
                    <div className="font-medium">User {i + 1}</div>
                    <div className="text-xs text-muted-foreground">2h ago</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">This is a sample post content...</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNavbar>
        <BottomNavbar.Item icon={<HomeIcon />} label="Feed" active />
        <BottomNavbar.Item icon={<SearchIcon />} label="Discover" />
        <BottomNavbar.FAB icon={<PlusIcon />} label="Create post" />
        <BottomNavbar.Item icon={<BellIcon />} label="Activity" badge={12} />
        <BottomNavbar.Item icon={<UserIcon />} label="Profile" />
      </BottomNavbar>
    </PhoneContainer>
  ),
}
