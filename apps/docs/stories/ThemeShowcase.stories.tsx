import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { Input } from '@ourcodelab/oclui'

const meta: Meta = {
  title: 'Theme/Theme Showcase - Simple',
  parameters: {
    layout: 'padded',
  },
}

export default meta

type Story = StoryObj

export const SimplePreview: Story = {
  render: () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Simple Theme Preview</h2>
      <div className={`theme-default bg-background p-6 rounded-lg border border-border`}>
        <p className="text-sm text-muted-foreground mb-3">This is a simplified preview to avoid complex parsing issues.</p>
        <Input placeholder="Try typing..." />
      </div>
    </div>
  ),
}

const ThemePreview = ({ themeName, mode }: { themeName: string; mode: 'light' | 'dark' }) => (
  <div className={`theme-${themeName} ${mode === 'dark' ? 'dark' : ''} bg-background text-foreground p-6 rounded-lg border border-border`}>
    <div className="mb-4">
      <h3 className="text-lg font-bold capitalize">{themeName} - {mode}</h3>
      <p className="text-sm text-muted-foreground">Preview of components in this theme</p>
    </div>
    
    <div className="space-y-4">
      {/* Buttons */}
      <div className="flex flex-wrap gap-2">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      
      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
        <Badge variant="success">Success</Badge>
      </div>
      
      {/* Alert */}
      <Alert>
        <strong>Info:</strong> This is an informational alert message.
      </Alert>
      
      {/* Input */}
      <div className="flex gap-2">
        <Input placeholder="Enter text..." className="max-w-xs" />
        <Button>Submit</Button>
      </div>
      
      {/* Progress */}
      <Progress value={65} className="max-w-xs" />
      
      {/* Card */}
      <Card className="max-w-sm p-4">
        <div className="flex items-center gap-3">
          <Avatar fallback="JD" />
          <div>
            <div className="font-medium">John Doe</div>
            <div className="text-sm text-muted-foreground">john@example.com</div>
          </div>
        </div>
      </Card>
    </div>
  </div>
)

export const AllThemesLightMode: Story = {
  render: () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Light Mode - All Themes</h2>
      <div className="grid gap-6">
        <ThemePreview themeName="classic" mode="light" />
        <ThemePreview themeName="serenity" mode="light" />
        <ThemePreview themeName="vibrance" mode="light" />
        <ThemePreview themeName="minimalist" mode="light" />
        <ThemePreview themeName="executive" mode="light" />
      </div>
    </div>
  ),
}

export const AllThemesDarkMode: Story = {
  render: () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-4">Dark Mode - All Themes</h2>
      <div className="grid gap-6">
        <ThemePreview themeName="classic" mode="dark" />
        <ThemePreview themeName="serenity" mode="dark" />
        <ThemePreview themeName="vibrance" mode="dark" />
        <ThemePreview themeName="minimalist" mode="dark" />
        <ThemePreview themeName="executive" mode="dark" />
      </div>
    </div>
  ),
}

export const SideBySideComparison: Story = {
  render: () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Theme Comparison</h2>
      
      {/* Default Theme */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Default Theme</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <ThemePreview themeName="default" mode="light" />
          <ThemePreview themeName="default" mode="dark" />
        </div>
      </div>
      
      {/* Corporate Theme */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Corporate Theme</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <ThemePreview themeName="corporate" mode="light" />
          <ThemePreview themeName="corporate" mode="dark" />
        </div>
      </div>
      
      {/* Minimal Theme */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Minimal Theme</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <ThemePreview themeName="minimal" mode="light" />
          <ThemePreview themeName="minimal" mode="dark" />
        </div>
      </div>
    </div>
  ),
}

export const ButtonShowcase: Story = {
  render: () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Button Variants Across Themes</h2>
      
      {['classic', 'serenity', 'vibrance', 'minimalist', 'executive'].map((theme) => (
        <div key={theme} className="space-y-4">
          <h3 className="text-lg font-semibold capitalize">{theme} Theme</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Light */}
            <div className={`theme-${theme} bg-background p-4 rounded-lg border border-border`}>
              <p className="text-sm text-muted-foreground mb-3">Light Mode</p>
              <div className="flex flex-wrap gap-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="success">Success</Button>
                <Button variant="warning">Warning</Button>
                <Button variant="info">Info</Button>
              </div>
            </div>
            {/* Dark */}
            <div className={`theme-${theme} dark bg-background p-4 rounded-lg border border-border`}>
              <p className="text-sm text-muted-foreground mb-3">Dark Mode</p>
              <div className="flex flex-wrap gap-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="success">Success</Button>
                <Button variant="warning">Warning</Button>
                <Button variant="info">Info</Button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
}

export const ColorsShowcase: Story = {
  render: () => {
    const colorVars = [
      { name: 'Background', var: 'bg-background', text: 'text-foreground' },
      { name: 'Card', var: 'bg-card', text: 'text-card-foreground' },
      { name: 'Primary', var: 'bg-primary', text: 'text-primary-foreground' },
      { name: 'Secondary', var: 'bg-secondary', text: 'text-secondary-foreground' },
      { name: 'Muted', var: 'bg-muted', text: 'text-muted-foreground' },
      { name: 'Accent', var: 'bg-accent', text: 'text-accent-foreground' },
      { name: 'Destructive', var: 'bg-destructive', text: 'text-destructive-foreground' },
      { name: 'Success', var: 'bg-success', text: 'text-success-foreground' },
      { name: 'Warning', var: 'bg-warning', text: 'text-warning-foreground' },
      { name: 'Info', var: 'bg-info', text: 'text-info-foreground' },
    ]
    
    return (
      <div className="space-y-8">
        <h2 className="text-2xl font-bold">Color Palette Across Themes</h2>
        
        {['default', 'corporate', 'minimal'].map((theme) => (
          <div key={theme} className="space-y-4">
            <h3 className="text-lg font-semibold capitalize">{theme} Theme</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {/* Light */}
              <div className={`theme-${theme} bg-background p-4 rounded-lg border border-border`}>
                <p className="text-sm text-muted-foreground mb-3">Light Mode</p>
                <div className="grid grid-cols-5 gap-2">
                  {colorVars.map((color) => (
                    <div
                      key={color.name}
                      className={`${color.var} ${color.text} p-2 rounded text-xs font-medium text-center`}
                    >
                      {color.name}
                    </div>
                  ))}
                </div>
              </div>
              {/* Dark */}
              <div className={`theme-${theme} dark bg-background p-4 rounded-lg border border-border`}>
                <p className="text-sm text-muted-foreground mb-3">Dark Mode</p>
                <div className="grid grid-cols-5 gap-2">
                  {colorVars.map((color) => (
                    <div
                      key={color.name}
                      className={`${color.var} ${color.text} p-2 rounded text-xs font-medium text-center`}
                    >
                      {color.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  },
}

export const FormElements: Story = {
  render: () => (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Form Elements Across Themes</h2>
      
      {['default', 'corporate', 'minimal'].map((theme) => (
        <div key={theme} className="space-y-4">
          <h3 className="text-lg font-semibold capitalize">{theme} Theme</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Light */}
            <div className={`theme-${theme} bg-background p-4 rounded-lg border border-border`}>
              <p className="text-sm text-muted-foreground mb-3">Light Mode</p>
              <div className="space-y-4">
                <Input placeholder="Enter your email..." />
                <div className="flex items-center gap-2">
                  <Switch id="switch-light" />
                  <label htmlFor="switch-light" className="text-sm">Enable notifications</label>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Progress</label>
                  <Progress value={45} />
                </div>
              </div>
            </div>
            {/* Dark */}
            <div className={`theme-${theme} dark bg-background p-4 rounded-lg border border-border`}>
              <p className="text-sm text-muted-foreground mb-3">Dark Mode</p>
              <div className="space-y-4">
                <Input placeholder="Enter your email..." />
                <div className="flex items-center gap-2">
                  <Switch id="switch-dark" />
                  <label htmlFor="switch-dark" className="text-sm">Enable notifications</label>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium">Progress</label>
                  <Progress value={45} />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
}

export const InteractiveThemeSwitcher: Story = {
  render: () => {
    const [theme, setTheme] = React.useState('default')
    const [mode, setMode] = React.useState<'light' | 'dark'>('light')
    
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Theme:</span>
            <select 
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="px-3 py-1.5 border border-input rounded-md text-sm bg-background"
            >
              <option value="default">Default</option>
              <option value="corporate">Corporate</option>
              <option value="minimal">Minimal</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Mode:</span>
            <button
              onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}
              className="px-3 py-1.5 border border-input rounded-md text-sm bg-background hover:bg-muted transition-colors"
            >
              {mode === 'light' ? (<><SunIcon className="w-4 h-4 inline-block mr-2"/> Light</>) : (<><MoonIcon className="w-4 h-4 inline-block mr-2"/> Dark</>)}
            </button>
          </div>
        </div>
        
        <div className={`theme-${theme} ${mode === 'dark' ? 'dark' : ''} bg-background text-foreground p-6 rounded-lg border border-border transition-all`}>
          <h3 className="text-xl font-bold mb-2">Interactive Preview</h3>
          <p className="text-muted-foreground mb-6">
            Use the controls above to switch between themes and modes.
          </p>
          
          <Tabs defaultValue="buttons">
            <TabsList>
              <TabsTrigger value="buttons">Buttons</TabsTrigger>
              <TabsTrigger value="cards">Cards</TabsTrigger>
              <TabsTrigger value="forms">Forms</TabsTrigger>
            </TabsList>
            <TabsContent value="buttons" className="pt-4">
              <div className="flex flex-wrap gap-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="success">Success</Button>
              </div>
            </TabsContent>
            <TabsContent value="cards" className="pt-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-4">
                  <h4 className="font-semibold">Card Title</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    This is a card component with themed styling.
                  </p>
                </Card>
                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar fallback="AB" />
                    <div>
                      <div className="font-medium">Alice Brown</div>
                      <div className="text-sm text-muted-foreground">Developer</div>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="forms" className="pt-4">
              <div className="space-y-4 max-w-md">
                <Input placeholder="Your name" />
                <Input placeholder="Your email" type="email" />
                <div className="flex items-center gap-2">
                  <Switch />
                  <span className="text-sm">Subscribe to newsletter</span>
                </div>
                <Button className="w-full">Submit</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    )
  },
}
