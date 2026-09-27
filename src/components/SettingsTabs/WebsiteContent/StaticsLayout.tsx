import CustomInput from '@/customs/Input'
import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import React from 'react'

const StaticsLayout = () => {
    return (
        <SettingsCardLayout
            cardTitle="إحصائيات الموقع (Statistics)"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CustomInput
                    name="statistics.property_for_sale"
                    type="number"
                    placeholder="عدد العقارات المعروضة للبيع"
                    rules={{
                        required: false,
                    }}
                />

                <CustomInput
                    name="statistics.happy_customer"
                    type="number"
                    placeholder="عدد العملاء السعداء"
                    rules={{
                        required: false,
                    }}
                />

                <CustomInput
                    name="statistics.year_of_experience"
                    type="number"
                    placeholder="عدد سنوات الخبرة"
                    rules={{
                        required: false,
                    }}
                />

                <CustomInput
                    name="statistics.good_property_buy"
                    type="number"
                    placeholder="عدد العقارات المباعة"
                    rules={{
                        required: false,
                    }}
                />
                <CustomInput
                    name='statistics.year_of_establishment'
                    type='number'
                    placeholder='سنة التأسيس'
                    rules={{
                        required: false,
                    }}
                />
            </div>
        </SettingsCardLayout>
    )
}

export default StaticsLayout