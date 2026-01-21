import { forwardRef, useState, useRef } from 'react'
import { cn } from '../../lib/utils'

export interface FileUploadProps {
  /**
   * Accepted file types (e.g., 'image/*', '.pdf,.doc')
   */
  accept?: string
  /**
   * Allow multiple file selection
   */
  multiple?: boolean
  /**
   * Maximum file size in bytes
   */
  maxSize?: number
  /**
   * Maximum number of files (when multiple is true)
   */
  maxFiles?: number
  /**
   * Callback when files are selected
   */
  onFilesChange?: (files: File[]) => void
  /**
   * Callback when there's an error
   */
  onError?: (error: string) => void
  /**
   * Whether the component is disabled
   */
  disabled?: boolean
  /**
   * Custom upload icon
   */
  icon?: React.ReactNode
  /**
   * Primary text
   */
  title?: string
  /**
   * Secondary text
   */
  description?: string
  /**
   * Additional class name
   */
  className?: string
}

/**
 * FileUpload component for uploading files via drag-and-drop or click.
 * 
 * @example
 * ```tsx
 * <FileUpload
 *   accept="image/*"
 *   multiple
 *   maxSize={5 * 1024 * 1024}
 *   onFilesChange={(files) => console.log(files)}
 * />
 * ```
 */
const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      accept,
      multiple = false,
      maxSize,
      maxFiles,
      onFilesChange,
      onError,
      disabled = false,
      icon,
      title = 'Click to upload or drag and drop',
      description,
      className,
    },
    ref
  ) => {
    const [isDragging, setIsDragging] = useState(false)
    const [files, setFiles] = useState<File[]>([])
    const inputRef = useRef<HTMLInputElement>(null)

    const handleFiles = (fileList: FileList | null) => {
      if (!fileList) return

      const newFiles = Array.from(fileList)

      // Validate max files
      if (maxFiles && newFiles.length + files.length > maxFiles) {
        onError?.(`Maximum ${maxFiles} files allowed`)
        return
      }

      // Validate file sizes
      if (maxSize) {
        const oversizedFile = newFiles.find((file) => file.size > maxSize)
        if (oversizedFile) {
          onError?.(`File "${oversizedFile.name}" exceeds maximum size of ${formatFileSize(maxSize)}`)
          return
        }
      }

      const updatedFiles = multiple ? [...files, ...newFiles] : newFiles
      setFiles(updatedFiles)
      onFilesChange?.(updatedFiles)
    }

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      if (disabled) return
      handleFiles(e.dataTransfer.files)
    }

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault()
      if (!disabled) setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
    }

    const handleClick = () => {
      if (!disabled) {
        inputRef.current?.click()
      }
    }

    const removeFile = (index: number) => {
      const updatedFiles = files.filter((_, i) => i !== index)
      setFiles(updatedFiles)
      onFilesChange?.(updatedFiles)
    }

    return (
      <div className={cn('w-full', className)}>
        <div
          className={cn(
            'relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-6 transition-colors',
            isDragging && 'border-primary bg-primary/5',
            !isDragging && 'border-muted-foreground/25 hover:border-muted-foreground/50',
            disabled && 'cursor-not-allowed opacity-50',
            !disabled && 'cursor-pointer'
          )}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={handleClick}
        >
          <input
            ref={(node) => {
              (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = node
              if (typeof ref === 'function') ref(node)
              else if (ref) ref.current = node
            }}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />

          <div className="text-muted-foreground mb-2">
            {icon || (
              <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            )}
          </div>

          <p className="text-sm font-medium text-foreground">{title}</p>
          {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
        </div>

        {/* File list */}
        {files.length > 0 && (
          <ul className="mt-4 space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="flex items-center justify-between rounded-md border bg-muted/50 px-3 py-2"
              >
                <div className="flex items-center gap-2 overflow-hidden">
                  <svg className="h-4 w-4 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="truncate text-sm">{file.name}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    ({formatFileSize(file.size)})
                  </span>
                </div>
                <button
                  type="button"
                  className="ml-2 shrink-0 rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeFile(index)
                  }}
                  aria-label="Remove file"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
)

FileUpload.displayName = 'FileUpload'

function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export { FileUpload }
