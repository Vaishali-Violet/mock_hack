import { Toaster as Sonner } from 'sonner'

const Toaster = ({ ...props }) => {
    return (
        <Sonner
            theme="dark"
            className="toaster group"
            toastOptions={{
                classNames: {
                    toast:
                        'group toast group-[.toaster]:bg-secondary group-[.toaster]:text-primary-foreground group-[.toaster]:border-accentmintgreen/20 group-[.toaster]:shadow-xl group-[.toaster]:backdrop-blur-md',
                    description: 'group-[.toast]:text-primary-foreground/70',
                    actionButton:
                        'group-[.toast]:bg-accentmintgreen group-[.toast]:text-primary',
                    cancelButton:
                        'group-[.toast]:bg-secondary group-[.toast]:text-primary-foreground',
                    success: 'group-[.toaster]:border-accentmintgreen/50',
                    error: 'group-[.toaster]:border-destructive/50',
                },
            }}
            {...props}
        />
    )
}

export { Toaster }
