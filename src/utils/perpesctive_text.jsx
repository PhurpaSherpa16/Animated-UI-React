import { cn } from '../lib/cn'

export function PerspectiveText({label, className}) {
    return (
        <div className="text_div h-full w-full flex flex-col items-center justify-center">
            <p className={className}>{label}</p>
            <p className={cn("",className)}>{label}</p>
        </div>
    )
}
    