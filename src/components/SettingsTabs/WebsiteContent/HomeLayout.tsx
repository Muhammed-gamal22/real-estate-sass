import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import CustomInput from '@/customs/Input'
import ImageUploadBox from '@/customs/ImageUploadBox'
import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { getData } from '@/services/services'
import { WebsiteSettingsType } from '@/types'
import useSettingsStore from '@/store/models/settings-store';

const HomeLayout = () => {
    const form = useForm<WebsiteSettingsType>();
    const { setHeroFile } = useSettingsStore()
    const {
        data: resData,
    } = useQuery({
        queryKey: ["website-settings"],
        staleTime: Infinity,
        queryFn: () => getData("/website-settings"),
    });

    const settings: WebsiteSettingsType =
        resData?.websiteSettings || {};
    return (
        <SettingsCardLayout
            cardTitle="قسم Home (الرئيسي)"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <CustomInput
                        name="hero.title"
                        placeholder="العنوان الرئيسي"
                        rules={{
                            required: false,
                        }}
                    />

                    <div className="space-y-2">
                        <Label className="text-sm font-medium">
                            النص الفرعي
                        </Label>

                        <Controller
                            name="hero.subtitle"
                            control={
                                form.control
                            }
                            render={({
                                field,
                            }) => (
                                <Textarea
                                    {...field}
                                    placeholder="وصف قصير يظهر تحت العنوان الرئيسي..."
                                    className="resize-none"
                                    rows={4}
                                />
                            )}
                        />
                    </div>
                </div>

                <ImageUploadBox
                    label="صورة خلفية Home"
                    currentUrl={
                        settings?.hero
                            ?.background_image
                            ?.url || "/hero-villa.jpg"
                    }
                    onUpload={(file) =>
                        setHeroFile(file)
                    }
                    aspect="16/9"
                />
            </div>
        </SettingsCardLayout>
    )
}

export default HomeLayout