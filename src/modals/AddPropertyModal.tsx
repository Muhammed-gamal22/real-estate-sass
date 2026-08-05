import CustomInput from '@/customs/Input'
import ModalLayout from '@/Layouts/ModalLayout'
import { DialogDescription, DialogTitle } from '@radix-ui/react-dialog'
import { useDispatch, useSelector } from 'react-redux'
import { FormProvider, useForm } from 'react-hook-form'
import CustomButton from '@/customs/Button'
import SelectBox from '@/customs/SelectBox'
import { InputFile } from '@/customs/InputFile'
import { DialogFooter } from '@/components/ui/dialog'
import { useModalStore } from '@/store/models/model-store'
import { useMutation, useQuery } from '@tanstack/react-query'
import { getData, postData } from '@/services/services'
import { PropertyType } from '@/types'
import { Label } from '@radix-ui/react-label'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
const AddPropertyModal = () => {
  const { isOpenPropertyModal, closePropertyModal } = useModalStore()
  const queryClient = useQueryClient()

  const { mutate: createProperty, isPending } = useMutation({
    mutationFn: (data: FormData) => postData("/properties", data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["properties"],
      });
      closePropertyModal()
      toast.success("تم إضافة العقار بنجاح")
    },
    onError: (error) => {
      toast.error(error.message)
    }
  })

  const { data: resData } = useQuery({
    queryKey: ["property_types"],
    queryFn: () => getData("/properties/property_types"),
  })
  const { propertyTypes = [] } = resData || {}
  const methods = useForm({
    defaultValues: {
      "property_name": "",
      "property_location": "",
      "property_type": "",
      "property_location_lat": 0,
      "property_location_lng": 0,
      "property_description": "",
      "property_beds": 0,
      "property_baths": 0,
      "property_space": 0,
      "property_price": 0,
      "property_photos": [],
      "property_other_type": "",
    },
  });
  const onSubmit = async (data: PropertyType) => {
    const formData = new FormData();
    formData.append("property_name", data.property_name);
    formData.append("property_location", data.property_location);
    const property_type =
      data.property_type === "أخرى"
        ? data.property_other_type
        : data.property_type;
    formData.append("property_type", property_type);
    formData.append(
      "property_location_lat",
      data.property_location_lat.toString()
    );
    formData.append(
      "property_location_lng",
      data.property_location_lng.toString()
    );
    formData.append("property_description", data.property_description);
    formData.append("property_beds", data.property_beds.toString());
    formData.append("property_baths", data.property_baths.toString());
    formData.append("property_space", data.property_space.toString());
    formData.append("property_price", data.property_price.toString());
    for (const file of data.property_photos) {
      formData.append("property_photos", file as any);
    }
    await createProperty(formData);
  };

  const { data: propertyRes } = useQuery({
    queryKey: ["property_status"],
    queryFn: () => getData("/properties/property_status"),
  })

  const propertyStatusOptions = propertyRes?.propertyStatus?.map((type: string) => ({
    value: type,
    label: type,
  }))

  return (
    <ModalLayout open={isOpenPropertyModal} onOpenChange={closePropertyModal} className="max-w-2xl w-full">
      <FormProvider  {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className='max-h-[600px] overflow-y-auto'>
            <DialogTitle>إضافة عقار</DialogTitle>
            <DialogDescription dir="rtl">
              <div dir='rtl' className="space-y-6  mt-4">
                <CustomInput name="property_name" placeholder="إسم العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <CustomInput name="property_location" placeholder="إسم الحى" rules={{ required: "هذا الحقل مطلوب" }} />
                <div className='flex flex-col gap-2'>
                  <Label>نوع العقار</Label>
                  <SelectBox
                    options={propertyTypes?.map((type: any) => ({ value: type, label: type }))}
                    name='property_type'
                    placeholder="نوع العقار"
                    rules={{ required: "هذا الحقل مطلوب" }} />

                </div>
                {methods.watch("property_type") === "أخرى" && <CustomInput name="property_other_type" placeholder={"ادخل النوع  (أخرى)"} rules={{ required: "هذا الحقل مطلوب" }} />}
                <CustomInput name="property_description" placeholder="وصف العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <SelectBox options={propertyStatusOptions || []} name="property_status" placeholder="حالة العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <div className='grid gap-3 grid-cols-3'>
                  <CustomInput name="property_beds" type="number" placeholder="عدد الغرف" rules={{ required: false }} />
                  <CustomInput name="property_baths" type="number" placeholder="عدد الحمامات" rules={{ required: false }} />
                  <CustomInput name="property_space" type="number" placeholder="المساحة" rules={{ required: "هذا الحقل مطلوب" }} />
                </div>
                <CustomInput name="property_price" type="number" placeholder="السعر" rules={{ required: "هذا الحقل مطلوب" }} />
                <InputFile
                  type="file"
                  accept="image/*"
                  multiple
                  name="property_photos"
                  placeholder="صورة العقار"
                  rules={{
                    required: "يجب اختيار صورة واحدة على الأقل",

                    setValueAs: (files: FileList | null) =>
                      files ? Array.from(files) : [],

                    validate: (files: File[]) => {
                      if (!files || files.length === 0) {
                        return "اختر صورة";
                      }

                      for (const file of files) {
                        if (!file.type.startsWith("image/")) {
                          return "يجب أن تكون الملفات صور فقط";
                        }

                        if (file.size > 2 * 1024 * 1024) {
                          return "حجم الصورة يجب أن يكون أقل من 2MB";
                        }
                      }

                      return true;
                    },
                  }}
                />

              </div>
            </DialogDescription>
          </div>
          <DialogFooter className='flex mt-[10px] sm:justify-start ml-auto gap-3'>
            <div className='flex justify-start gap-3'>
              <CustomButton
                className='bg-primary text-white px-4 py-2 rounded-lg'
                type="submit" disabled={isPending}>
                {isPending ?
                  <div className='flex justify-center gap-3 items-center'>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <p>جاري الإضافة ... </p>
                  </div>
                  : "إضافة"}</CustomButton>
              <CustomButton
                type='button'
                className='bg-secondary hover:text-white border-card-foreground text-card-foreground px-4 py-2 rounded-lg'
                onClick={closePropertyModal}>إلغاء</CustomButton>
            </div>
          </DialogFooter>

        </form>
      </FormProvider>
    </ModalLayout>
  )
}

export default AddPropertyModal