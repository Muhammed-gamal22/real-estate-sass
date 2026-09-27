import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import React from 'react'
import CustomInput from '@/customs/Input'
import { Phone, Mail, MapPin, Link } from 'lucide-react'
import { UseFormReturn } from 'react-hook-form'
import { WebsiteSettingsType } from '@/types'

const ContactLayout = () => {
    return (
        <SettingsCardLayout
            cardTitle="معلومات التواصل على الموقع"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none z-10" />

                    <CustomInput
                        name="contact_info.phone"
                        placeholder="رقم الهاتف"
                        rules={{
                            required: false,
                        }}
                    />
                </div>

                <div className="relative">
                    <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none z-10" />

                    <CustomInput
                        name="contact_info.email"
                        placeholder="البريد الإلكتروني"
                        rules={{
                            required: false,
                        }}
                    />
                </div>

                <div className="relative">
                    <Link className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none z-10" />

                    <CustomInput
                        name="contact_info.website"
                        placeholder="رابط الموقع"
                        rules={{
                            required: false,
                        }}
                    />
                </div>

                <div className="relative md:col-span-2">
                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none z-10" />

                    <CustomInput
                        name="contact_info.address"
                        placeholder="العنوان"
                        rules={{
                            required: false,
                        }}
                    />
                </div>
            </div>
        </SettingsCardLayout >
    )
}

export default ContactLayout