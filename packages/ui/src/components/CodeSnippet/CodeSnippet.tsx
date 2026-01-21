import { forwardRef, useState } from 'react'
import { cn } from '../../lib/utils'

export interface CodeSnippetProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The code to display
   */
  code: string
  /**
   * Programming language (for display)
   */
  language?: string
  /**
   * Whether to show line numbers
   */
  showLineNumbers?: boolean
  /**
   * Whether to show the copy button
   */
  showCopyButton?: boolean
  /**
   * Filename to display
   */
  filename?: string
  /**
   * Lines to highlight (1-indexed)
   */
  highlightLines?: number[]
}

/**
 * CodeSnippet component for displaying code with syntax highlighting support.
 * 
 * @example
 * ```tsx
 * <CodeSnippet
 *   code={`const greeting = 'Hello, World!';
 * console.log(greeting);`}
 *   language="javascript"
 *   showLineNumbers
 *   showCopyButton
 * />
 * ```
 */
const CodeSnippet = forwardRef<HTMLDivElement, CodeSnippetProps>(
  (
    {
      className,
      code,
      language,
      showLineNumbers = true,
      showCopyButton = true,
      filename,
      highlightLines = [],
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = useState(false)

    const lines = code.split('\n')

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch (err) {
        console.error('Failed to copy:', err)
      }
    }

    return (
      <div
        ref={ref}
        className={cn(
          'rounded-lg border border-border bg-muted overflow-hidden',
          className
        )}
        {...props}
      >
        {/* Header */}
        {(filename || language || showCopyButton) && (
          <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/50">
            <div className="flex items-center gap-2">
              {filename && (
                <span className="text-sm font-medium text-foreground">
                  {filename}
                </span>
              )}
              {language && !filename && (
                <span className="text-xs text-muted-foreground uppercase">
                  {language}
                </span>
              )}
            </div>
            {showCopyButton && (
              <button
                type="button"
                className={cn(
                  'flex items-center gap-1 px-2 py-1 text-xs rounded',
                  'text-muted-foreground hover:text-foreground hover:bg-muted',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  'transition-colors'
                )}
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
            )}
          </div>
        )}

        {/* Code */}
        <div className="overflow-x-auto">
          <pre className="p-4 text-sm font-mono">
            <code>
              {lines.map((line, index) => (
                <div
                  key={index}
                  className={cn(
                    'leading-6',
                    highlightLines.includes(index + 1) && 'bg-primary/10 -mx-4 px-4'
                  )}
                >
                  {showLineNumbers && (
                    <span className="inline-block w-8 text-right mr-4 text-muted-foreground select-none">
                      {index + 1}
                    </span>
                  )}
                  <span>{line || ' '}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    )
  }
)

CodeSnippet.displayName = 'CodeSnippet'

export { CodeSnippet }
