import { useCallback, useState } from "react"
import {ToastContext} from "./toast_context"
import { AnimatePresence } from "motion/react"
import Toast from "../projects/components/toast"

export default function ToastProvider({children}){
    const [toasts, setToasts] = useState([])
    
    const removeToast = useCallback((id)=>{
        setToasts((prev)=>prev.filter((t)=>t.id !== id))
    }, [])

    const addToast = useCallback((toast)=>{
        const id = Date.now()
        setToasts((prev)=>[...prev, {id, ...toast}])
        setTimeout(()=>{
            removeToast(id)
        }, 3000)
    }, [removeToast])


    return(
        <ToastContext.Provider value={{toasts, addToast, removeToast}}>
            {children}
            <div className="fixed bottom-16 right-4 z-50 flex flex-col items-end gap-3 pointer-events-none">
                <AnimatePresence>
                    {toasts.map((toast, index) => (
                        <div key={toast.id} className="pointer-events-auto absolute" style={{bottom: `${index * -8}px`}}>
                            <Toast 
                                {...toast} 
                                onRemove={removeToast} 
                            />
                        </div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    )
}