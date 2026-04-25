import { Info, Image as ImageIcon, Camera,FileUp, ListMinus } from "lucide-react"
import CardLayout from '@/Layouts/CardLayout'
import CustomInput from "@/customs/Input"
import { FormProvider, useForm } from "react-hook-form";
import SelectBox from "@/customs/SelectBox";

const OPTIONS=[
  {
      value:"1",
      label:"متاح"
  },
  {
      value:"2",
      label:"محجوز"
  },
  {
      value:"3",
      label:"مباع"
  }
]
const EditProperty = () => {
  const methods = useForm({
    mode:"onChange",
    defaultValues: {
      "property-name": "dasdsadasd",
      "location": "",
      "property-type": "",
      "description":"",
      beds: 0,
      baths: 0,
      area: 0,
      price: 0,
      status: "",
      image:""
    },
  });

  const onSubmit = (data:any) => {
    console.log(data)
  }
  return (
    <FormProvider {...methods}>
    <form onSubmit={methods.handleSubmit(onSubmit)}>
      <div className='flex flex-col gap-2'>
        <h2 className='text-xl font-bold'>
          تعديل العقار: فيلا فاخرة - حي النرجس  
        </h2>
        <p className='text-sm text-muted-foreground'>
        تحديث بيانات العقار والصور والوصف العام
        </p>
        <CardLayout className='p-8 mt-3'>
          <div className='flex items-center gap-2'>
          <Info className="text-primary w-[16px] h-[16px]" />
          <h2 className='text-sm font-bold'>المعلومات الأساسية</h2>
          </div>
          <div className="grid mt-4 grid-cols-1 md:grid-cols-2 gap-6">
              <CustomInput name="property-name" placeholder="إسم العقار" rules={{required:"هذا الحقل مطلوب"}}/>
              <CustomInput name="location" placeholder="الموقع" rules={{required:"هذا الحقل مطلوب"}}/>
              <CustomInput name="property-type" placeholder="نوع العقار" rules={{required:"هذا الحقل مطلوب"}}/>
              <CustomInput name="description" placeholder="وصف العقار" rules={{required:"هذا الحقل مطلوب"}}/>
              <CustomInput name="beds" placeholder="عدد الغرف" rules={{required:"هذا الحقل مطلوب"}}/>
              <CustomInput name="baths" placeholder="عدد الحمامات" rules={{required:"هذا الحقل مطلوب"}}/>
              <CustomInput name="area" placeholder="المساحة (م²)" rules={{required:"هذا الحقل مطلوب"}}/>
              <CustomInput name="price" placeholder="السعر" rules={{required:"هذا الحقل مطلوب"}}/>
              <div className="flex flex-col gap-2">
                <span>حالة العقار</span>
                <SelectBox options={OPTIONS}  name="status" placeholder="حالة العقار" rules={{required:"هذا الحقل مطلوب"}}/>
              </div>
          </div>
        </CardLayout>
        <CardLayout className='p-8 mt-3'>
          <div className="flex items-center justify-between">
              <div className='flex items-center gap-2'>
              <ImageIcon className="text-primary w-[16px] h-[16px]" />
              <h2 className='text-sm font-bold'>معرض الصور</h2>
            </div>
            <label htmlFor="image" className="flex text-primary gap-2 text-[16px] items-center cursor-pointer">
              <Camera className="text-primary w-[16px] h-[16px]" />
              <span className="underline">إضافة صور جديدة</span>
            </label>
            <input type="file" id="image" className="hidden"/>
          </div>
          <div className="grid mt-4 w-3/4 grid-cols-4 gap-6">
              <img className="w-full h-[250px] rounded-lg object-cover" src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop" alt="" />
              <img className="w-full h-[250px] rounded-lg object-cover" src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop" alt="" />
              <img className="w-full h-[250px] rounded-lg object-cover" src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop" alt="" />
              <label htmlFor="image" className="flex rounded-lg flex-col items-center justify-center text-primary gap-2 text-[16px] h-[250px] border border-primary border-dashed cursor-pointer">
              <FileUp  className="text-primary w-[32px] h-[32px]"/>
              <span className="font-bold inline-block">رفع ملفات</span>
            </label>
            <input type="file" id="image" className="hidden"/>
          </div>
        </CardLayout>
        <CardLayout className='p-8 mt-3' >
         <div className='flex items-center gap-2'>
         <ListMinus  className="text-primary w-[16px] h-[16px]" />
         <h2 className='text-sm font-bold'>معلومات العقار</h2>
         </div>
         <textarea name="" id="" className="w-full mt-6 h-[200px] border border-border rounded-lg p-2"></textarea>
        </CardLayout>
      </div>
    </form>
    </FormProvider>
  )
}

export default EditProperty