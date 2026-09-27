import CustomInput from '@/customs/Input'
import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import React from 'react'
import { Controller, useFieldArray, UseFormReturn } from 'react-hook-form';
import { WebsiteSettingsType } from '@/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ServiceFeatures from '../ServiceFeatures';
import { realEstateIcons } from '@/constants';
import { Plus, Trash2 } from 'lucide-react';
import { Label } from '@/components/ui/label';


const ServicesLayout = ({ form }: { form: UseFormReturn<WebsiteSettingsType, any, any> }) => {

    const {
        fields: serviceFields,
        append: appendService,
        remove: removeService,
    } = useFieldArray({
        control: form.control,
        name: "services.items",
    });

    return (
        < SettingsCardLayout
            cardTitle="خدمات الموقع (Services)"
        >
            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <CustomInput
                        name="services.title"
                        placeholder="عنوان الخدمات"
                        rules={{
                            required: false,
                        }}
                    />

                    <CustomInput
                        name="services.description"
                        placeholder="وصف الخدمات"
                        rules={{
                            required: false,
                        }}
                    />
                </div>
                {serviceFields.map(
                    (
                        service,
                        serviceIndex
                    ) => (
                        <div
                            key={service.id}
                            className="rounded-xl border p-4 space-y-5"
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold">
                                    الخدمة{" "}
                                    {serviceIndex + 1}
                                </h3>

                                <button
                                    type="button"
                                    onClick={() =>
                                        removeService(
                                            serviceIndex
                                        )
                                    }
                                    className="text-destructive hover:opacity-70 transition-opacity"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <CustomInput
                                    name={`services.items.${serviceIndex}.title`}
                                    placeholder="اسم الخدمة"
                                    rules={{
                                        required:
                                            true,
                                    }}
                                />
                                <Controller
                                    name={`services.items.${serviceIndex}.icon`}
                                    control={
                                        form.control
                                    }
                                    render={({
                                        field,
                                    }) => (
                                        <div className='flex flex-col gap-2'>
                                            <Label>اختر أيقونة الخدمة</Label>
                                            <Select
                                                value={
                                                    field.value ||
                                                    ""
                                                }
                                                onValueChange={
                                                    field.onChange
                                                }
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="اختر أيقونة الخدمة" />
                                                </SelectTrigger>

                                                <SelectContent>
                                                    {realEstateIcons.map(
                                                        ({
                                                            name,
                                                            icon: Icon,
                                                        }) => (
                                                            <SelectItem
                                                                key={
                                                                    name
                                                                }
                                                                value={
                                                                    name
                                                                }
                                                            >
                                                                <div className="flex items-center gap-2">
                                                                    <Icon className="w-4 h-4" />

                                                                    <span>
                                                                        {
                                                                            name
                                                                        }
                                                                    </span>
                                                                </div>
                                                            </SelectItem>
                                                        )
                                                    )}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    )}
                                />

                                <div className="md:col-span-2">
                                    <CustomInput
                                        name={`services.items.${serviceIndex}.description`}
                                        placeholder="وصف الخدمة"
                                        rules={{
                                            required:
                                                false,
                                        }}
                                    />
                                </div>
                            </div>
                            <ServiceFeatures
                                serviceIndex={
                                    serviceIndex
                                }
                            />
                        </div>
                    )
                )}
                <button
                    type="button"
                    onClick={() =>
                        appendService({
                            title: "",
                            description: "",
                            icon: "Building2",
                            features: [],
                        })
                    }
                    className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
                >
                    <Plus className="w-4 h-4" />

                    إضافة خدمة
                </button>
            </div>
        </SettingsCardLayout >
    )
}

export default ServicesLayout