import CustomInput from '@/customs/Input'
import ModalLayout from '@/Layouts/ModalLayout'
import { closeModal } from '@/store/modalReducer/modalReducer'
import { DialogDescription, DialogTitle } from '@radix-ui/react-dialog'
import { useDispatch, useSelector } from 'react-redux'
import { FormProvider, useForm } from 'react-hook-form'
import CustomButton from '@/customs/Button'
import SelectBox from '@/customs/SelectBox'
import { InputFile } from '@/customs/InputFile'
import { DialogFooter } from '@/components/ui/dialog'
import { Home } from 'lucide-react'

const AddNewProject = () => {
  const dispatch = useDispatch()
  const isOpen = useSelector((state: {modal:{isOpen:boolean}}) => state.modal.isOpen);
  const methods = useForm({
    defaultValues: {
      "project-name": "",
      "project-location": "",
      "project-delivery-date": "",
      "num-of-units": 0,
      "project-budget": 0,
      "project-status": "",
      "num-of-sold-units": 0,
    },
  });
  const onOpenChange = () => {
    dispatch(closeModal())
  }
  const onSubmit = (data:any) => {
    console.log(data)
  }



const PROJECT_STATUS=[
    {
        value:"1",
        label:"قيد التنفيذ"
    },
    {
        value:"2",
        label:"مكتمل"
    },
    {
        value:"3",
        label:"تخطيط"
    }
]


 
  return (
   <ModalLayout   open={isOpen} onOpenChange={onOpenChange} className="max-w-2xl w-full">
    <FormProvider  {...methods}>
    <form   onSubmit={methods.handleSubmit(onSubmit)}>
      <div className='max-h-[600px] overflow-y-auto'>
    <DialogTitle className='flex items-center gap-2'>
        <div className='flex bg-primary p-2 rounded-md items-center gap-2'>
         <Home className='h-4 w-4 md:w-5 md:h-5 text-white '/>
        </div>
        <div className='flex flex-col gap-[1px]'>
        <h2 className='text-lg font-semibold'>إضافة مشروع جديد</h2>
        <p className='text-sm text-muted-foreground'>أدخل تفاصيل المشروع العقاري الجديد بدقة</p>
        </div>  
    </DialogTitle>

    <DialogDescription dir="rtl">
     <div dir='rtl' className="space-y-6  mt-4">
      <CustomInput name="project-name"  placeholder="إسم المشروع" rules={{required:"هذا الحقل مطلوب"}}/>
      <div className='flex w-full  items-center gap-3'>
        <div className='flex w-[50%] flex-col gap-2'>
        <label>حالة المشروع</label>
       <SelectBox name='project-status' options={PROJECT_STATUS} placeholder="حالة المشروع" rules={{required:"هذا الحقل مطلوب"}}/>
       </div>
      <div className='w-[50%] mt-1'>
      <CustomInput    name="project-location"  placeholder="الموقع" rules={{required:"هذا الحقل مطلوب"}}/>
      </div>
       {/* <CustomInput type="date" name="project-delivery-date"  placeholder="تاريخ التسليم" rules={{required:"هذا الحقل مطلوب"}}/> */}
      </div>
      <div className='grid grid-cols-2 gap-4'>
        <CustomInput type="number" name="num-of-units"  placeholder="اجمالى الوحدات " rules={{required:"هذا الحقل مطلوب"}}/>
        <CustomInput type="number" name="num-of-sold-units"  placeholder="الوحدات المباعة" rules={{required:"هذا الحقل مطلوب"}}/>
      </div>
      <div className='grid  w-full grid-cols-4 gap-4'>
         <div className='col-span-1'>
         <CustomInput className='w-full'  type="date" name="project-delivery-date"  placeholder="تاريخ التسليم" rules={{required:"هذا الحقل مطلوب"}}/>
         </div>
         <div className='col-span-3'>
         <CustomInput className='w-full' type="number" name="project-budget"  placeholder="ميزانية المشروع" rules={{required:"هذا الحقل مطلوب"}}/>
         </div>
      </div>
      <div>
      <CustomInput name="project-manager"  placeholder="مدير المشروع" rules={{required:"هذا الحقل مطلوب"}}/>
      </div>

     </div>
    </DialogDescription>
    </div>
    <DialogFooter className='flex mt-[10px] justify-start sm:justify-start ml-auto gap-3'>
       <div className='flex justify-end w-full gap-3'>
        <CustomButton 
        className='bg-primary text-white px-4 py-2 rounded-lg' 
        type="submit">إضافة المشروع</CustomButton>
        <CustomButton 
        className='bg-secondary hover:text-white border-card-foreground text-card-foreground px-4 py-2 rounded-lg' 
        onClick={onOpenChange}>إلغاء</CustomButton>
       </div>
       </DialogFooter>
   
    </form>
    </FormProvider>
   </ModalLayout>
  )
}

export default AddNewProject