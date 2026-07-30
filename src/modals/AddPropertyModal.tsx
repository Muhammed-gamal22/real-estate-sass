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
import { useMutation } from '@tanstack/react-query'
import { postData } from '@/services/services'
import { PropertyType } from '@/types'

const AddPropertyModal = () => {
  const { isOpenPropertyModal, closePropertyModal } = useModalStore()
  const { mutate: createProperty } = useMutation({
    mutationFn: (data: FormData) => postData("/properties", data),
    onSuccess: () => {
      closePropertyModal()
      // toast.success("تم إضافة العقار بنجاح")
    },
    onError: (error) => {
      // toast.error(error)
    }
  })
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
    },
  });
  const onSubmit = async (data: PropertyType) => {
    const formData = new FormData();
    formData.append("property_name", data.property_name);
    formData.append("property_location", data.property_location);
    formData.append("property_type", data.property_type);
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


  const OPTIONS = [
    {
      value: "1",
      label: "متاح"
    },
    {
      value: "2",
      label: "محجوز"
    },
    {
      value: "3",
      label: "مباع"
    }
  ]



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
                <CustomInput name="property_type" placeholder="نوع العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <CustomInput name="property_description" placeholder="وصف العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <SelectBox options={OPTIONS} name="property_status" placeholder="حالة العقار" rules={{ required: "هذا الحقل مطلوب" }} />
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
                type="submit">إضافة</CustomButton>
              {/* <CustomButton
                className='bg-secondary hover:text-white border-card-foreground text-card-foreground px-4 py-2 rounded-lg'
                onClick={onOpenChange}>إلغاء</CustomButton> */}
            </div>
          </DialogFooter>

        </form>
      </FormProvider>
    </ModalLayout>
  )
}

export default AddPropertyModal