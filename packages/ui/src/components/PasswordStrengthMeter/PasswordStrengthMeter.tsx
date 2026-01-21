import { forwardRef, useMemo } from 'react'
import { cn } from '../../lib/utils'

export interface PasswordStrengthMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The password to evaluate
   */
  password: string
  /**
   * Custom strength labels
   */
  labels?: {
    veryWeak?: string
    weak?: string
    fair?: string
    strong?: string
    veryStrong?: string
  }
  /**
   * Whether to show the strength label
   */
  showLabel?: boolean
  /**
   * Whether to show strength requirements
   */
  showRequirements?: boolean
}

/**
 * PasswordStrengthMeter component for visualizing password strength.
 * 
 * @example
 * ```tsx
 * <PasswordStrengthMeter
 *   password={password}
 *   showLabel
 *   showRequirements
 * />
 * ```
 */
const PasswordStrengthMeter = forwardRef<HTMLDivElement, PasswordStrengthMeterProps>(
  (
    {
      className,
      password,
      labels = {},
      showLabel = true,
      showRequirements = false,
      ...props
    },
    ref
  ) => {
    const strengthLabels = {
      veryWeak: labels.veryWeak || 'Very Weak',
      weak: labels.weak || 'Weak',
      fair: labels.fair || 'Fair',
      strong: labels.strong || 'Strong',
      veryStrong: labels.veryStrong || 'Very Strong',
    }

    const { strength, checks } = useMemo(() => {
      const checks = {
        minLength: password.length >= 8,
        hasUppercase: /[A-Z]/.test(password),
        hasLowercase: /[a-z]/.test(password),
        hasNumber: /\d/.test(password),
        hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      }

      let score = 0
      if (checks.minLength) score++
      if (checks.hasUppercase) score++
      if (checks.hasLowercase) score++
      if (checks.hasNumber) score++
      if (checks.hasSpecial) score++
      if (password.length >= 12) score++
      if (password.length >= 16) score++

      let strength: 'veryWeak' | 'weak' | 'fair' | 'strong' | 'veryStrong'
      if (score <= 1) strength = 'veryWeak'
      else if (score <= 2) strength = 'weak'
      else if (score <= 4) strength = 'fair'
      else if (score <= 5) strength = 'strong'
      else strength = 'veryStrong'

      return { strength, checks, score }
    }, [password])

    const strengthColors = {
      veryWeak: 'bg-destructive',
      weak: 'bg-orange-500',
      fair: 'bg-yellow-500',
      strong: 'bg-success',
      veryStrong: 'bg-green-600',
    }

    const strengthWidth = {
      veryWeak: 'w-1/5',
      weak: 'w-2/5',
      fair: 'w-3/5',
      strong: 'w-4/5',
      veryStrong: 'w-full',
    }

    const strengthTextColors = {
      veryWeak: 'text-destructive',
      weak: 'text-orange-500',
      fair: 'text-yellow-600',
      strong: 'text-success',
      veryStrong: 'text-green-600',
    }

    if (!password) return null

    return (
      <div
        ref={ref}
        className={cn('space-y-2', className)}
        {...props}
      >
        {/* Strength bar */}
        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
          <div
            className={cn(
              'h-full transition-all duration-300 rounded-full',
              strengthColors[strength],
              strengthWidth[strength]
            )}
          />
        </div>

        {/* Label */}
        {showLabel && (
          <p className={cn('text-xs font-medium', strengthTextColors[strength])}>
            {strengthLabels[strength]}
          </p>
        )}

        {/* Requirements */}
        {showRequirements && (
          <ul className="text-xs space-y-1">
            <li className={cn(
              'flex items-center gap-1.5',
              checks.minLength ? 'text-success' : 'text-muted-foreground'
            )}>
              {checks.minLength ? (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              At least 8 characters
            </li>
            <li className={cn(
              'flex items-center gap-1.5',
              checks.hasUppercase ? 'text-success' : 'text-muted-foreground'
            )}>
              {checks.hasUppercase ? (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              One uppercase letter
            </li>
            <li className={cn(
              'flex items-center gap-1.5',
              checks.hasLowercase ? 'text-success' : 'text-muted-foreground'
            )}>
              {checks.hasLowercase ? (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              One lowercase letter
            </li>
            <li className={cn(
              'flex items-center gap-1.5',
              checks.hasNumber ? 'text-success' : 'text-muted-foreground'
            )}>
              {checks.hasNumber ? (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              One number
            </li>
            <li className={cn(
              'flex items-center gap-1.5',
              checks.hasSpecial ? 'text-success' : 'text-muted-foreground'
            )}>
              {checks.hasSpecial ? (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
              One special character
            </li>
          </ul>
        )}
      </div>
    )
  }
)

PasswordStrengthMeter.displayName = 'PasswordStrengthMeter'

export { PasswordStrengthMeter }
