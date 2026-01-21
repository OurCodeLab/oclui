import React from 'react'
import type { Preview } from '@storybook/react'
import '../styles/globals.css'

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    backgrounds: {
      disable: true,
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Select the theme',
      defaultValue: 'classic',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'classic', title: 'Classic' },
          { value: 'serenity', title: 'Serenity (Pastel)' },
          { value: 'vibrance', title: 'Vibrance (Loud)' },
          { value: 'minimalist', title: 'Minimalist' },
          { value: 'executive', title: 'Executive (Soft Corporate)' },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      name: 'Mode',
      description: 'Light or dark mode',
      defaultValue: 'light',
      toolbar: {
        icon: 'sun',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || 'default'
      const mode = context.globals.mode || 'light'
      
      return (
        <div 
          className={`theme-${theme} ${mode === 'dark' ? 'dark' : ''} bg-background text-foreground min-h-[100px] p-4 transition-colors`}
        >
          <Story />
        </div>
      )
    },
  ],
}

export default preview
