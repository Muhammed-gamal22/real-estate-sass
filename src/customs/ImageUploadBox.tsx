import { Label } from "@/components/ui/label"
import { useRef, useState, useEffect } from "react";
import { Upload } from "lucide-react";

export default function ImageUploadBox({
    label,
    currentUrl,
    onUpload,
    aspect = "16/9",
}: {
    label: string;
    currentUrl?: string;
    onUpload: (file: File) => void;
    aspect?: string;
}) {
    const inputRef = useRef<HTMLInputElement>(null);

    const [preview, setPreview] = useState<string | undefined>(
        currentUrl
    );

    useEffect(() => {
        setPreview(currentUrl);
    }, [currentUrl]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const previewUrl = URL.createObjectURL(file);

        setPreview(previewUrl);
        onUpload(file);
    };

    return (
        <div className="space-y-2">
            <Label className="text-sm font-medium text-foreground">
                {label}
            </Label>

            <div
                onClick={() => inputRef.current?.click()}
                className="relative border-2 border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-primary transition-colors group"
                style={{ aspectRatio: aspect }}
            >
                {preview ? (
                    <img
                        src={preview}
                        alt={label}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                        <Upload className="w-8 h-8" />

                        <span className="text-xs">
                            انقر لرفع الصورة
                        </span>
                    </div>
                )}

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Upload className="w-6 h-6 text-white" />
                </div>
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleChange}
            />
        </div>
    );
}