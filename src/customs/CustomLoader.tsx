import { Loader2 } from "lucide-react"

const CustomLoader = ({ text }: { text?: string }) => {
    return (
        <div className="glass-card w-full rounded-xl p-12 flex flex-col items-center justify-center gap-3 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm">{text || "جاري التحميل..."}</p>
        </div>
    )
}

export default CustomLoader