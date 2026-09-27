import CustomInput from "@/customs/Input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@radix-ui/react-select";
import { LucideIcon, Plus, Trash2 } from "lucide-react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { WebsiteSettingsType } from "@/types"

const ServiceFeatures = ({
    serviceIndex,
    realEstateIcons,
}: {
    serviceIndex: number;
    realEstateIcons: { name: string; icon: LucideIcon }[];
}) => {
    const { control } = useFormContext<WebsiteSettingsType>();

    const {
        fields,
        append,
        remove,
    } = useFieldArray({
        control,
        name: `services.items.${serviceIndex}.features`,
    });

    return (
        <div className="border-t pt-5 space-y-4">

            <div className="flex items-center justify-between">
                <h4 className="font-medium">
                    مميزات الخدمة
                </h4>

                <button
                    type="button"
                    onClick={() =>
                        append({
                            title: "",
                            description: "",
                            icon: "BadgeCheck",
                        })
                    }
                    className="flex items-center gap-1 text-sm"
                >
                    <Plus className="w-4 h-4" />
                    إضافة ميزة
                </button>
            </div>

            {fields.map((field, featureIndex) => (
                <div
                    key={field.id}
                    className="grid grid-cols-1 md:grid-cols-[1fr_1fr_200px_auto] gap-3 items-center"
                >

                    <CustomInput
                        name={`services.items.${serviceIndex}.features.${featureIndex}.title`}
                        placeholder="اسم الميزة"
                        rules={{ required: true }}
                    />

                    <button
                        type="button"
                        onClick={() => remove(featureIndex)}
                        className="text-destructive"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>

                </div>
            ))}
        </div>
    );
};

export default ServiceFeatures;