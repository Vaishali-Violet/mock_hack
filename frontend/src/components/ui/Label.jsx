import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

const Label = forwardRef(({ className, ...props }, ref) => (
    <label
        ref={ref}
        className={cn(
            'font-heading text-sm font-bold uppercase tracking-wider text-primary-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
            className
        )}
        {...props}
    />
))
Label.displayName = 'Label'

export { Label }
