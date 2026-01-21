import React from 'react'
import { BackToTop } from '@ourcodelab/oclui'

export default {
  title: 'Utilities/BackToTop',
}

export const Default = {
  render: () => (
    <div style={{ height: 1200 }}>
      <p className="p-6">Scroll down and a BackToTop button will appear (visual test).</p>
      <BackToTop />
    </div>
  ),
} 
