import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import React from 'react'
import CustomInput from '@/customs/Input'
import { Facebook, Instagram, Twitter, Linkedin, Youtube, Phone } from 'lucide-react'

const SocialLayout = () => {
    return (

        <SettingsCardLayout
            cardTitle="الروابط الاجتماعية"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                    {
                        name: "social_links.facebook",
                        placeholder:
                            "رابط Facebook",
                        icon: Facebook,
                    },
                    {
                        name: "social_links.instagram",
                        placeholder:
                            "رابط Instagram",
                        icon: Instagram,
                    },
                    {
                        name: "social_links.twitter",
                        placeholder:
                            "رابط Twitter / X",
                        icon: Twitter,
                    },
                    {
                        name: "social_links.linkedin",
                        placeholder:
                            "رابط LinkedIn",
                        icon: Linkedin,
                    },
                    {
                        name: "social_links.youtube",
                        placeholder:
                            "رابط YouTube",
                        icon: Youtube,
                    },
                    {
                        name: "social_links.whatsapp",
                        placeholder:
                            "رقم WhatsApp",
                        icon: Phone,
                    },
                ].map(
                    ({
                        name,
                        placeholder,
                        icon: Icon,
                    }) => (
                        <div
                            key={name}
                            className="relative"
                        >
                            <Icon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none z-10" />

                            <CustomInput
                                name={name}
                                placeholder={
                                    placeholder
                                }
                                rules={{
                                    required:
                                        false,
                                }}
                            />
                        </div>
                    )
                )}
            </div>
        </SettingsCardLayout >
    )
}

export default SocialLayout