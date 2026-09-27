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
import { ClientType } from "@/types";
import { useEffect, useState } from "react";
import { UserPlus, AlertCircle, Loader2 } from "lucide-react";

const STAGE_OPTIONS = [
  { value: "جديد", label: "جديد" },
  { value: "متابعة", label: "متابعة" },
  { value: "تفاوض", label: "تفاوض" },
  { value: "مغلق", label: "مغلق" },
  { value: "ملغي", label: "ملغي" },
];

const SOURCE_OPTIONS = [
  { value: "موقع إلكتروني", label: "موقع إلكتروني" },
  { value: "إعلان", label: "إعلان" },
  { value: "تحويل", label: "تحويل" },
  { value: "معرض", label: "معرض" },
  { value: "أخرى", label: "أخرى" },
];

const AddNewClient = ({ clientId }: { clientId?: string }) => {
  const queryClient = useQueryClient();
  const { isOpenNewClient, closeNewClient } = useModalStore();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { data: clientRes, isLoading: isLoadingClient } = useQuery({
    queryKey: ["clients", clientId],
    queryFn: () => getData(`clients/${clientId}`),
    enabled: !!clientId && isOpenNewClient,
  });

  const clientData = clientRes?.client || clientRes?.data;

  const { mutate: createClient, isPending: isPendingCreate } = useMutation({
    mutationFn: (data: ClientType) => postData("clients", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      setErrorMessage(null);
      closeNewClient();
      methods.reset();
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        "حدث خطأ أثناء إضافة العميل، يرجى التأكد من إدخال كافة البيانات بشكل صحيح";
      setErrorMessage(msg);
    },
  });

  const { mutate: updateClient, isPending: isPendingUpdate } = useMutation({
    mutationFn: (data: ClientType) => patchData(`clients/${clientId}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      setErrorMessage(null);
      closeNewClient();
      methods.reset();
    },
    onError: (err: any) => {
      const msg =
        err?.response?.data?.message ||
        "حدث خطأ أثناء تعديل البيانات، يرجى المحاولة مرة أخرى";
      setErrorMessage(msg);
    },
  });

  const methods = useForm<ClientType>({
    mode: "onChange",
    defaultValues: {
      client_name: "",
      client_phone: "",
      client_email: "",
      client_address: "",
      property_interest: "",
      source: "موقع إلكتروني",
      stage: "جديد",
      notes: "",
    },
  });

  useEffect(() => {
    setErrorMessage(null);
    if (clientId && clientData) {
      methods.reset({
        client_name: clientData.client_name || "",
        client_phone: clientData.client_phone || "",
        client_email: clientData.client_email || "",
        client_address: clientData.client_address || "",
        property_interest: clientData.property_interest || "",
        source: clientData.source || "موقع إلكتروني",
        stage: clientData.stage || "جديد",
        notes: clientData.notes || "",
      });
    } else if (!clientId) {
      methods.reset({
        client_name: "",
        client_phone: "",
        client_email: "",
        client_address: "",
        property_interest: "",
        source: "موقع إلكتروني",
        stage: "جديد",
        notes: "",
      });
    }
  }, [clientId, clientData, isOpenNewClient, methods]);

  const onSubmit = (data: ClientType) => {
    setErrorMessage(null);
    if (clientId) {
      updateClient(data);
    } else {
      createClient(data);
    }
  };

  const isSubmitting = isPendingCreate || isPendingUpdate;

  return (
    <ModalLayout
      open={isOpenNewClient}
      onOpenChange={() => {
        setErrorMessage(null);
        closeNewClient();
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
                  {clientId ? "تعديل بيانات العميل" : "إضافة عميل جديد"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  جمِيع البيانات مطلوبة لضمان دقة معلومات العميل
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

                {isLoadingClient ? (
                  <div className="py-12 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    <p className="text-sm">جاري تحميل بيانات العميل...</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <CustomInput
                        name="client_name"
                        placeholder="إسم العميل *"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
                      <CustomInput
                        name="client_phone"
                        placeholder="رقم العميل *"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <CustomInput
                        name="client_email"
                        placeholder="البريد الإلكتروني *"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
                      <CustomInput
                        name="client_address"
                        placeholder="العنوان *"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
                    </div>

                    <CustomInput
                      name="property_interest"
                      placeholder="العقار المهتم به *"
                      rules={{ required: "هذا الحقل مطلوب" }}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">مرحلة العميل *</label>
                        <SelectBox
                          name="stage"
                          options={STAGE_OPTIONS}
                          placeholder="اختر المرحلة"
                          rules={{ required: "هذا الحقل مطلوب" }}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium">المصدر *</label>
                        <SelectBox
                          name="source"
                          options={SOURCE_OPTIONS}
                          placeholder="اختر المصدر"
                          rules={{ required: "هذا الحقل مطلوب" }}
                        />
                      </div>
                    </div>

                    <CustomInput
                      name="notes"
                      placeholder="الملاحظات *"
                      rules={{ required: "هذا الحقل مطلوب" }}
                    />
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
                disabled={isSubmitting || isLoadingClient}
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSubmitting
                  ? "جاري الحفظ..."
                  : clientId
                  ? "حفظ التعديلات"
                  : "إضافة العميل"}
              </CustomButton>
              <CustomButton
                type="button"
                className="bg-secondary hover:text-white border-card-foreground text-card-foreground px-4 py-2 rounded-lg"
                onClick={() => {
                  setErrorMessage(null);
                  closeNewClient();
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

export default AddNewClient;