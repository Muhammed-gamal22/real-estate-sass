import CustomInput from '@/customs/Input'
import ModalLayout from '@/Layouts/ModalLayout'
import { DialogDescription, DialogTitle } from '@radix-ui/react-dialog'
import { useDispatch, useSelector } from 'react-redux'
import { FormProvider, useForm } from 'react-hook-form'
import CustomButton from '@/customs/Button'
import SelectBox from '@/customs/SelectBox'
import { InputFile } from '@/customs/InputFile'
import { DialogFooter } from '@/components/ui/dialog'

const AddPropertyModal = () => {
  const methods = useForm({
    defaultValues: {
      "property-name": "",
      "neighborhood-name": "",
      "property-type": "",
      beds: 0,
      baths: 0,
      area: 0,
      price: 0,
      status: "",
      image: ""
    },
  });
  // const onOpenChange = () => {
  //   dispatch(closeModal())
  // }
  const onSubmit = (data: any) => {
    console.log(data)
  }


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
    <ModalLayout open={false} onOpenChange={() => { }} className="max-w-2xl w-full">
      <FormProvider  {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className='max-h-[600px] overflow-y-auto'>
            <DialogTitle>إضافة عقار</DialogTitle>
            <DialogDescription dir="rtl">
              <div dir='rtl' className="space-y-6  mt-4">
                <CustomInput name="property-name" placeholder="إسم العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <CustomInput name="neighborhood-name" placeholder="إسم الحى" rules={{ required: "هذا الحقل مطلوب" }} />
                <CustomInput name="property-type" placeholder="نوع العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <CustomInput name="description" placeholder="وصف العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <SelectBox options={OPTIONS} name="status" placeholder="حالة العقار" rules={{ required: "هذا الحقل مطلوب" }} />
                <div className='grid gap-3 grid-cols-3'>
                  <CustomInput name="beds" type="number" placeholder="عدد الغرف" rules={{ required: false }} />
                  <CustomInput name="baths" type="number" placeholder="عدد الحمامات" rules={{ required: false }} />
                  <CustomInput name="area" type="number" placeholder="المساحة" rules={{ required: "هذا الحقل مطلوب" }} />
                </div>
                <CustomInput name="price" type="number" placeholder="السعر" rules={{ required: "هذا الحقل مطلوب" }} />
                <InputFile rules={
                  {
                    required: "يجب اختيار صورة واحدة على الأقل",
                    validate: (files: FileList) => {
                      if (!files || files.length === 0) return "اختر صورة";

                      for (let file of Array.from(files)) {
                        if (!file.type.startsWith("image/")) {
                          return "يجب أن تكون الملفات صور فقط";
                        }
                        if (file.size > 2 * 1024 * 1024) {
                          return "حجم الصورة يجب أن يكون أقل من 2MB";
                        }
                      }
                      return true;
                    },
                  }
                } name="image" placeholder="صورة العقار" />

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