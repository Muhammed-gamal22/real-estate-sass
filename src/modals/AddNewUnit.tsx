import CustomInput from "@/customs/Input";
import ModalLayout from "@/Layouts/ModalLayout";
import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { FormProvider, useForm } from "react-hook-form";
import CustomButton from "@/customs/Button";
import SelectBox from "@/customs/SelectBox";
import { DialogFooter } from "@/components/ui/dialog";
import { Home, AlertCircle, Loader2 } from "lucide-react";
import { useModalStore } from "@/store/models/model-store";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getData, patchData, postData } from "@/services/services";
import { UnitType } from "@/types";
import { useEffect, useState } from "react";

const AddNewUnit = ({
  unitId,
  setUnitId,
}: {
  unitId: string;
  setUnitId: (unitId: string) => void;
}) => {
  const { isOpenUnitModal, closeUnitModal } = useModalStore();
  const queryClient = useQueryClient();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const methods = useForm<UnitType>({
    mode: "onChange",
    defaultValues: {
      unit_name: "",
      project_name: "",
      unit_status: "متاح",
      unit_type: "",
      unit_space: "",
      unit_price: "",
    },
  });
  const { data: unitTypesDataRes } = useQuery({
    queryKey: ["units-types", methods.watch("project_name")],
    queryFn: () => getData("units/get-unit-types", {
      project_name: methods.watch("project_name")
    }),
  });
  // console.log(unitTypesDataRes)
  const unitTypes = unitTypesDataRes?.unitTypes?.map((unitType: any) => ({
    label: unitType.label,
    value: unitType._id,
  })) || []
  const { data: projectsNamesRes } = useQuery({
    queryKey: ["projectNames"],
    queryFn: () => getData("units/get-project-names"),
    enabled: isOpenUnitModal,
  });

  const project_names = projectsNamesRes?.project_names || [];

  const { data: unitStatusRes } = useQuery({
    queryKey: ["unit-status"],
    queryFn: () => getData("units/get-unit-status"),
    enabled: isOpenUnitModal,
  });

  const unit_status = unitStatusRes?.unit_status || ["متاح", "محجوز", "مباع"];

  const { mutate: updateUnit, isPending: isPendingUpdate } = useMutation({
    mutationFn: (data: UnitType) => patchData(`units/${unitId}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["units"] });
      queryClient.invalidateQueries({ queryKey: ["unit-statics"] });
      setErrorMessage(null);
      closeUnitModal();
      setUnitId("");
    },
    onError: (err: any) => {
      setErrorMessage(
        err?.response?.data?.message || "حدث خطأ أثناء تعديل الوحدة"
      );
    },
  });

  const { mutate: addUnit, isPending: isPendingAdd } = useMutation({
    mutationFn: (data: UnitType) => postData("units", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["units"] });
      queryClient.invalidateQueries({ queryKey: ["unit-statics"] });
      setErrorMessage(null);
      closeUnitModal();
      setUnitId("");
    },
    onError: (err: any) => {
      setErrorMessage(
        err?.response?.data?.message || "حدث خطأ أثناء إضافة الوحدة"
      );
    },
  });

  const { data: unitDataRes, isLoading: isLoadingUnitData } = useQuery({
    queryKey: ["units", unitId],
    queryFn: () => getData(`units/${unitId}`),
    enabled: !!unitId && isOpenUnitModal,
  });

  const unitData = unitDataRes?.unit

  useEffect(() => {
    setErrorMessage(null);
    if (unitId && unitData) {
      methods.reset({
        unit_name: unitData.unit_name || "",
        project_name: unitData.project_name || "",
        unit_status: unitData.unit_status || "متاح",
        unit_type: unitData.unit_type || "",
        unit_space: unitData.unit_space || "",
        unit_price: unitData.unit_price || "",
      });
    } else if (!unitId) {
      methods.reset({
        unit_name: "",
        project_name: "",
        unit_status: "متاح",
        unit_type: "",
        unit_space: "",
        unit_price: "",
      });
    }
  }, [unitId, unitData, isOpenUnitModal, methods]);

  const onSubmit = (data: UnitType) => {
    setErrorMessage(null);
    if (unitId) {
      updateUnit(data);
    } else {
      addUnit(data);
    }
  };

  const isSubmitting = isPendingAdd || isPendingUpdate;




  return (
    <ModalLayout
      open={isOpenUnitModal}
      onOpenChange={() => {
        setErrorMessage(null);
        setUnitId("");
        closeUnitModal();
      }}
      className="max-w-2xl w-full"
    >
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className="max-h-[600px] overflow-y-auto px-1">
            <DialogTitle className="flex items-center gap-2">
              <div className="flex bg-primary p-2 rounded-md items-center justify-center text-white">
                <Home className="h-5 w-5" />
              </div>
              <div className="flex flex-col gap-0.5">
                <h2 className="text-lg font-semibold">
                  {unitId ? "تعديل الوحدة" : "إضافة وحدة جديدة"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {unitId
                    ? "تحديث تفاصيل الوحدة العقارية"
                    : "أدخل تفاصيل الوحدة العقارية الجديدة بدقة"}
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

                {isLoadingUnitData ? (
                  <div className="py-12 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <Loader2 className="w-6 h-6 dfsanimate-spin text-primary" />
                    <p className="text-sm">جاري تحميل بيانات الوحدة...</p>
                  </div>
                ) : (
                  <>
                    <CustomInput
                      name="unit_name"
                      placeholder="اسم الوحدة *"
                      rules={{ required: "هذا الحقل مطلوب" }}
                    />

                    <div className="flex w-full flex-col gap-2">
                      <label className="text-sm font-medium">المشروع التابع له *</label>
                      <SelectBox
                        name="project_name"
                        placeholder="اختر المشروع"
                        rules={{ required: "هذا الحقل مطلوب" }}
                        options={project_names?.map((item: string) => ({
                          value: item,
                          label: item,
                        }))}
                      />
                    </div>

                    <div className="flex w-full flex-col gap-2">
                      <label className="text-sm font-medium">حالة الوحدة *</label>
                      <SelectBox
                        name="unit_status"
                        options={unit_status?.map((item: string) => ({
                          value: item,
                          label: item,
                        }))}
                        placeholder="اختر حالة الوحدة"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {methods.watch("project_name") && <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium">نوع الوحدة *</label>
                        <SelectBox
                          name="unit_type"
                          options={unitTypes}
                          placeholder="نوع الوحدة"
                          rules={{ required: "هذا الحقل مطلوب" }}
                        />
                      </div>}
                      <CustomInput
                        type="number"
                        name="unit_space"
                        placeholder="مساحة الوحدة (م²) *"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
                      <CustomInput
                        type="number"
                        name="unit_price"
                        placeholder="سعر الوحدة *"
                        rules={{ required: "هذا الحقل مطلوب" }}
                      />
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
                disabled={isSubmitting || isLoadingUnitData}
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                {isSubmitting
                  ? "جاري الحفظ..."
                  : unitId
                    ? "تعديل الوحدة"
                    : "إضافة الوحدة"}
              </CustomButton>
              <CustomButton
                type="button"
                className="bg-secondary hover:text-white border-card-foreground text-card-foreground px-4 py-2 rounded-lg"
                onClick={() => {
                  setErrorMessage(null);
                  setUnitId("");
                  closeUnitModal();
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

export default AddNewUnit;