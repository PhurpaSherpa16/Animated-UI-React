import { motion } from "motion/react"
import { XCircle, CheckCircle, Info, AlertTriangle, X } from "lucide-react"

const toastVariants = {
    success: {
        icon: <CheckCircle className="text-green-500" />,
        bg: "bg-green-50 border-green-200",
        text: "text-green-800"
    },
    error: {
        icon: <XCircle className="text-red-500" />,
        bg: "bg-red-50 border-red-200",
        text: "text-red-800"
    },
    warning: {
        icon: <AlertTriangle className="text-yellow-500" />,
        bg: "bg-yellow-50 border-yellow-200",
        text: "text-yellow-800"
    },
    info: {
        icon: <Info className="text-blue-500" />,
        bg: "bg-blue-50 border-blue-200",
        text: "text-blue-800"
    }
}

export default function Toast({ id, message, type = "info", onRemove }) {
    const variant = toastVariants[type] || toastVariants.info

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9, transition: { duration: 0.2 } }}
            className={`flex items-center gap-3 p-4 pr-10 rounded-lg border shadow-lg min-w-[300px] relative ${variant.bg}`}>
            <div className="flex-shrink-0">
                {variant.icon}
            </div>
            <p className={`text-sm font-medium ${variant.text}`}>
                {message}
            </p>
            <button onClick={() => onRemove(id)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1 
            hover:bg-black/5 rounded-full transition-colors">
                <X size={16} className={variant.text} />
            </button>
        </motion.div>
    )
}