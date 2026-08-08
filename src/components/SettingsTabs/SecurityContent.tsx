import CustomButton from '@/customs/Button'
import CustomInput from '@/customs/Input'
import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import { patchData } from '@/services/services'
import { useMutation } from '@tanstack/react-query'
import { FormProvider, useForm } from 'react-hook-form'
import { ChangePasswordFormValues } from '@/types'
import { useTokenStore } from '@/store/services/token-store'
import { ErrorResponse, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { AxiosError } from 'axios'

const SecurityContent = () => {
    const { removeToken } = useTokenStore()
    const navigate = useNavigate()
    const { id } = useParams()
    const { mutate: changePassword, isPending: changePasswordPending } = useMutation({
        mutationFn: (data: ChangePasswordFormValues) => patchData("/auth/updatePassword", data),
        onSuccess: () => {
            navigate(`/login/${id}`)
            localStorage.removeItem("token")
            removeToken();
        },
        onError: (error: AxiosError<{ message: string }>) => {
            toast.error(error?.response?.data.message || "حدث خطأ أثناء تحديث كلمة المرور")
        }
    })
    const form = useForm({
        defaultValues: {
            current_password: "",
            new_password: "",
            confirm_new_password: "",
        }
    })
    const handleSubmit = async (data: ChangePasswordFormValues) => {
        await changePassword(data)
    }
    return (
        <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <SettingsCardLayout cardTitle="إعدادات الأمان">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <CustomInput type="password" placeholder="كلمة المرور الحالية" name="current_password" rules={{ required: "كلمة المرور الحالية مطلوبة" }} />
                        </div>
                        <div />
                        <div className="space-y-2">
                            <CustomInput type="password" placeholder="كلمة المرور الجديدة" name="new_password" rules={{ required: "كلمة المرور الجديدة مطلوبة" }} />
                        </div>
                        <div className="space-y-2">
                            <CustomInput
                                type="password"
                                placeholder="تأكيد كلمة المرور"
                                name="confirm_new_password"
                                rules={{
                                    required: "تأكيد كلمة المرور مطلوبة",
                                    validate: (value) =>
                                        value === form.getValues("new_password") ||
                                        "كلمتا المرور غير متطابقتين",
                                }}
                            />
                        </div>
                    </div>
                    {/* <div className="space-y-4 pt-4 border-t border-border">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-foreground">المصادقة الثنائية (2FA)</p>
                                <p className="text-xs text-muted-foreground">تفعيل طبقة أمان إضافية</p>
                            </div>
                            <Switch />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-foreground">تسجيل الخروج التلقائي</p>
                                <p className="text-xs text-muted-foreground">بعد 30 دقيقة من عدم النشاط</p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                    </div> */}
                    <CustomButton type='submit'>{changePasswordPending ? "جاري التحديث" : "تحديث"}</CustomButton>
                    {/* <CustomButton type='submit' disabled={isPending} >{isPending ? "جاري الحفظ..." : "حفظ التغييرات"}</CustomButton> */}
                </SettingsCardLayout>
            </form>
        </FormProvider>
    )
}

export default SecurityContent