import CustomInput from '@/customs/Input'
import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import React from 'react'

const AboutLayout = () => {
    return (
        <SettingsCardLayout cardTitle="قسم من نحن">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CustomInput
                    name='about.title'
                    placeholder='العنوان'
                    rules={{ required: false }}
                />
                <CustomInput
                    name='about.description'
                    placeholder='الوصف'
                    rules={{ required: false }}
                />
            </div>
        </SettingsCardLayout>
    )
}

export default AboutLayout