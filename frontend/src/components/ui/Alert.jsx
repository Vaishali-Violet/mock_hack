import { forwardRef } from 'react'

const Alert = forwardRef(({ className = '', children, ...props }, ref) => {
    return (
        <div
            ref={ref}
            role="alert"
            className={`flex items-start gap-4 p-4 rounded-lg ${className}`}
            {...props}
        >
            {children}
        </div>
    )
})

Alert.displayName = 'Alert'

const AlertDescription = forwardRef(({ className = '', children, ...props }, ref) => {
    return (
        <p
            ref={ref}
            className={`text-sm ${className}`}
            {...props}
        >
            {children}
        </p>
    )
})

AlertDescription.displayName = 'AlertDescription'

export { Alert, AlertDescription }
