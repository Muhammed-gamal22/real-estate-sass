import CustomInput from '@/customs/Input'
import SettingsCardLayout from '@/Layouts/SettingsCardLayout'

const StoryLayout = () => {
    return (
        <SettingsCardLayout cardTitle='قسم قصتنا'>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <CustomInput
                    name='story.title'
                    placeholder='العنوان الرئيسي'
                    rules={{ required: false }}
                />
                <CustomInput
                    name='story.subtitle'
                    placeholder='العنوان الفرعي'
                    rules={{ required: false }}
                />
                <CustomInput
                    name='story.description'
                    placeholder='الوصف'
                    rules={{ required: false }}
                />
            </div>
        </SettingsCardLayout>
    )
}

export default StoryLayout