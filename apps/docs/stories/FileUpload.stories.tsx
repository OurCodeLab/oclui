import React from 'react'
import { FileUpload } from '@ourcodelab/oclui'

export default {
  title: 'Components/File Upload',
}

export const Default = {
  render: () => (
    <div className="p-6 max-w-md">
      <FileUpload onChange={(files) => console.log('files:', files)} />
    </div>
  ),
} 
