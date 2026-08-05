import ModalLayout from "@/Layouts/ModalLayout";
import { useModalStore } from "@/store/models/model-store";
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import CustomInput from "@/customs/Input";
import CustomButton from "@/customs/Button";
import SelectBox from "@/customs/SelectBox";
import { DialogFooter } from "@/components/ui/dialog";
import { FormProvider, useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getData, patchData, postData } from "@/services/services";
import { UserType } from "@/types";
import { useEffect, useState } from "react";
import { UserPlus, AlertCircle, Loader2 } from "lucide-react";

const ROLE_OPTIONS = [
  { value: "مدير النظام", label: "مدير النظام" },
  { value: "مدير مبيعات", label: "مدير مبيعات" },
  { value: "وكيل مبيعات", label: "وكيل مبيعات" },
  { value: "محاسب", label: "محاسب" },
];

const STATUS_OPTIONS = [
  { value: "نشط", label: "نشط" },
  { value: "غير نشط", label: "غير نشط" },
];

const AddNewUser = ({ userId }: { userId?: string }) => {
  const queryClient = useQueryClient();
  const { isOpenUserModal, closeUserModal } = useModalStore();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { data: userRes, isLoading: isLoadingUserData } = useQuery({
    queryKey: ["users", userId],
    queryFn: () => getData(`users/${userId}`),
    enabled: !!userId && isOpenUserModal,
  });

  const { data: roleRes, isLoading: isLoadingRoles } = useQuery({
    queryKey: ["roles"],
    queryFn: () => getData("users/roles"),
    enabled: isOpenUserModal,
  });

  const { data: statusRes, isLoading: isLoadingStatus } = useQuery({
    queryKey: ["status"],
    queryFn: () => getData("users/status"),
    enabled: isOpenUserModal,
  });

  const userData = userRes?.user || userRes?.data;
  const roles = roleRes?.userRoles || [];
  const statuses = statusRes?.userStatus || [];

  const { mutate: createUser, isPending: isPendingCreate } = useMutation({
    mutationFn: (data: UserType) => postData("users", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setErrorMessage(null);
      closeUserModal();
      methods.reset();
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        "حدث خطأ أثناء إضافة المستخدم، يرجى التأكد من البيانات المدخلة";
      setErrorMessage(msg);
    },
  });

  const { mutate: updateUser, isPending: isPendingUpdate } = useMutation({
    mutationFn: (data: UserType) => patchData(`users/${userId}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setErrorMessage(null);
      closeUserModal();
      methods.reset();
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        "حدث خطأ أثناء تعديل بيانات المستخدم، يرجى المحاولة لاحقاً";
      setErrorMessage(msg);
    },
  });

  const methods = useForm<UserType>({
    mode: "onChange",
    defaultValues: {
      user_name: "",
      user_email: "",
      user_password: "",
      phone: "",
      user_role: "وكيل مبيعات",
      user_status: "نشط",
    },
  });

  useEffect(() => {
    setErrorMessage(null);
    if (userId && userData) {
      methods.reset({
        user_name: userData.user_name || "",
        user_email: userData.user_email || "",
        phone: userData.phone || "",
        user_role: userData.user_role || "وكيل مبيعات",
        user_status: userData.user_status || "نشط",
        user_password: "",
      });
    } else if (!userId) {
      methods.reset({
        user_name: "",
        user_email: "",
        phone: "",
        user_role: "وكيل مبيعات",
        user_status: "نشط",
        user_password: "",
      });
    }
  }, [userId, userData, isOpenUserModal, methods]);

  const onSubmit = (data: UserType) => {
    setErrorMessage(null);
    if (userId) {
      updateUser(data);
    } else {
      createUser(data);
    }
  };

  const isSubmitting = isPendingCreate || isPendingUpdate;

  return (
    <ModalLayout
      open={isOpenUserModal}
      onOpenChange={() => {
        setErrorMessage(null);
        closeUserModal();
      }}
      className="max-w-2xl w-full"
    >
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className="max-h-[600px] overflow-y-auto px-1">
            <DialogTitle className="flex items-center gap-2">
              <div className="flex bg-primary p-2 rounded-md items-center justify-center text-white">
                <UserPlus className="h-5 w-5" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h2 className="text-lg font-semibold">
                  {userId ? "تعديل بيانات المستخدم" : "إضافة مستخدم جديد"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  أدخل تفاصيل حساب المستخدم للتحكم في الصلاحيات والدخول
                </p>
              </div>
            </DialogTitle>

            <DialogDescription dir="rtl">
              <div dir="rtl" className="space-y-4 mt-4">
                {errorMessage && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-lg flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {isLoadingUserData ? (
                  <div className="py-12 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    <p className="text-sm">جاري تحميل بيانات المستخدم...</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <CustomInput
                        name="user_name"
                        placeholder="اسم المستخدم *"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
                      <CustomInput
                        name="user_email"
                        placeholder="البريد الإلكتروني *"
                        rules={{
                          required: "هذا الحقل مطلوب",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "يرجى إدخال بريد إلكتروني صالح",
                          },
                        }}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <CustomInput
                        name="phone"
                        placeholder="رقم الهاتف *"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
                      <CustomInput
                        type="password"
                        name="user_password"
                        placeholder={
                          userId
                            ? "كلمة المرور (اتركه فارغاً للإبقاء عليها)"
                            : "كلمة المرور *"
                        }
                        rules={
                          userId
                            ? {}
                            : {
                              required: "هذا الحقل مطلوب",
                              minLength: {
                                value: 6,
                                message: "كلمة المرور 6 أحرف على الأقل",
                              },
                            }
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">الدور الوظيفي *</label>
                        <SelectBox
                          name="user_role"
                          options={roles?.map((role: string) => ({ value: role, label: role }))}
                          placeholder="اختر الدور"
                          rules={{ required: "هذا الحقل مطلوب" }}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">حالة الحساب *</label>
                        <SelectBox
                          name="user_status"
                          options={statuses?.map((status: string) => ({ value: status, label: status }))}
                          placeholder="اختر الحالة"
                          rules={{ required: "هذا الحقل مطلوب" }}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </DialogDescription>
          </div>

          <DialogFooter className="flex mt-6 justify-start sm:justify-start ml-auto gap-3">
            <div className="flex justify-end w-full gap-3">
              <CustomButton
                className="bg-primary text-white px-5 py-2 rounded-lg disabled:opacity-50 flex items-center gap-2"
                type="submit"
                disabled={isSubmitting || isLoadingUserData}
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSubmitting
                  ? "جاري الحفظ..."
                  : userId
                    ? "حفظ التعديلات"
                    : "إضافة المستخدم"}
              </CustomButton>
              <CustomButton
                type="button"
                className="bg-secondary hover:text-white border-card-foreground text-card-foreground px-4 py-2 rounded-lg"
                onClick={() => {
                  setErrorMessage(null);
                  closeUserModal();
                }}
              >
                إلغاء
              </CustomButton>
            </div>
          </DialogFooter>
        </form>
      </FormProvider>
    </ModalLayout>
  );
};

export default AddNewUser;
