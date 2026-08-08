import { FormProvider, useForm } from 'react-hook-form'
import { useMutation, useQuery } from '@tanstack/react-query'
import { getData, patchData } from '@/services/services'
import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import CustomInput from '@/customs/Input'
import CustomButton from '@/customs/Button'
import { ProfileType } from '@/types'
import { useEffect } from 'react'
import { toast } from "sonner"
const GeneralContent = () => {
    const { data: resData } = useQuery({
        queryKey: ["profile"],
        staleTime: Infinity,
        gcTime: Infinity,
        queryFn: () => getData(`/profile`),
    })

    const { mutate, isPending } = useMutation({
        mutationKey: ["profile"],
        mutationFn: (data: ProfileType) => patchData(`/profile`, data),
        onSuccess: () => {
            toast.success("تم حفظ التغييرات")
        },
        onError: (error) => {
            toast.error(error.message)
        }
    })
    const profileData = resData?.profile || {};

    const form = useForm<ProfileType>({
        defaultValues: {
            name: profileData?.name,
            email: profileData?.email,
            phone: profileData?.phone,
            commercial_register: profileData?.commercial_register,
            address: profileData?.address,
        }
    })
    useEffect(() => {
        if (profileData) {
            form.reset({
                name: profileData?.name,
                email: profileData?.email,
                phone: profileData?.phone,
                commercial_register: profileData?.commercial_register,
                address: profileData?.address,
            })
        }
    }, [profileData])
    const handleSubmit = (data: ProfileType) => {
        mutate(data)
    }

    return (
        <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <SettingsCardLayout cardTitle="معلومات الشركة">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <CustomInput placeholder="اسم الشركة" name="name" rules={{ required: "name is required" }} />
                        </div>
                        <div className="space-y-2">
                            <CustomInput placeholder="البريد الإلكتروني" name="email" rules={{ required: "email is required" }} />
                        </div>
                        <div className="space-y-2">
                            <CustomInput placeholder="رقم الهاتف" name="phone" rules={{ required: "phone is required" }} />
                        </div>
                        <div className="space-y-2">
                            <CustomInput placeholder="السجل التجاري" name="commercial_register" rules={{ required: "commercial_register is required" }} />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <CustomInput placeholder="العنوان" name="address" rules={{ required: "address is required" }} />
                        </div>
                    </div>
                    <CustomButton type='submit' disabled={isPending} >{isPending ? "جاري الحفظ..." : "حفظ التغييرات"}</CustomButton>
                </SettingsCardLayout>
            </form>
        </FormProvider>
    )
}

export default GeneralContent