import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
    'inline-flex items-center rounded-full border px-3 py-1 font-heading text-xs font-bold uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-accentmintgreen focus:ring-offset-2',
    {
        variants: {
            variant: {
                default:
                    'border-transparent bg-accentmintgreen text-primary shadow hover:bg-accentmintgreen/80',
                secondary:
                    'border-transparent bg-secondary text-primary-foreground hover:bg-secondary/80',
                destructive:
                    'border-transparent bg-destructive text-white shadow hover:bg-destructive/80',
                outline:
                    'border-accentmintgreen/30 text-accentmintgreen bg-accentmintgreen/10',
                success:
                    'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
                warning:
                    'border-amber-500/30 text-amber-400 bg-amber-500/10',
                info:
                    'border-cyan-500/30 text-cyan-400 bg-cyan-500/10',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
)

function Badge({ className, variant, ...props }) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    )
}

export { Badge, badgeVariants }
