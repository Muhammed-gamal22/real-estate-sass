import CustomInput from '@/customs/Input'
import ModalLayout from '@/Layouts/ModalLayout'
import { DialogDescription, DialogTitle } from '@radix-ui/react-dialog'
import { useDispatch, useSelector } from 'react-redux'
import { FormProvider, useForm } from 'react-hook-form'
import CustomButton from '@/customs/Button'
import SelectBox from '@/customs/SelectBox'
import { InputFile } from '@/customs/InputFile'
import { DialogFooter } from '@/components/ui/dialog'
import { Home } from 'lucide-react'
import { useModalStore } from '@/store/models/model-store'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getData, patchData, postData } from '@/services/services'
import { ProjectType } from '@/types'
import { useEffect } from 'react'
import { Label } from '@radix-ui/react-label'

const AddNewProject = ({ projectId }: { projectId: string }) => {
  const queryClient = useQueryClient()
  const { isOpenProjectModal, closeProjectModal } = useModalStore();
  const { data: resData } = useQuery({
    queryKey: ["project-status"],
    queryFn: () => getData("projects/status"),
  })
  const { data: projectTypesData } = useQuery({
    queryKey: ["project-types"],
    queryFn: () => getData("projects/project-types"),
  })
  const PROJECT_TYPES = projectTypesData?.projectTypes?.map((item: { _id: string, label: string }) => ({
    value: item._id,
    label: item.label
  }))

  const { mutate } = useMutation({
    mutationFn: (data: any) => postData("projects", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      closeProjectModal()
    }
  })

  const { mutate: updateProject, isPending: isPendingUpdate } = useMutation({
    mutationFn: (data: any) => patchData(`projects/${projectId}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      closeProjectModal()
    }
  })


  const { data: dataRes } = useQuery({
    queryKey: ["projects", projectId],
    queryFn: () => getData(`projects/${projectId}`),
    enabled: !!projectId
  })

  const project = dataRes?.project || {}

  const PROJECT_STATUS = resData?.status.map((item: string) => ({
    value: item,
    label: item
  }))
  console.log(PROJECT_TYPES)
  const methods = useForm({
    mode: "onChange",
    defaultValues: {
      "project_name": "",
      "project_location": "",
      "project_type": "",
      "project_delivery_date": "",
      "project_start_date": "",
      "location_lat": 0,
      "location_lng": 0,
      "project_budget": 0,
      "project_status": "",
      "project_manager": ""
    },
  });
  // const onOpenChange = () => {
  //   dispatch(closeModal())
  // }
  const onSubmit = (data: ProjectType) => {
    if (projectId) {
      updateProject(data)
    } else {
      mutate(data)
    }
  }
  useEffect(() => {
    if (projectId && methods) {
      methods.reset({
        project_name: project.project_name,
        project_location: project.project_location,
        project_delivery_date: project.project_delivery_date,
        project_start_date: project.project_start_date,
        location_lat: project.location_lat,
        location_lng: project.location_lng,
        project_budget: project.project_budget,
        project_status: project.project_status,
        project_manager: project.project_manager,
      })
    }
  }, [projectId, methods, project])


  return (
    <ModalLayout open={isOpenProjectModal} onOpenChange={closeProjectModal} className="max-w-2xl w-full">
      <FormProvider  {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className='max-h-[600px] overflow-y-auto'>
            <DialogTitle className='flex items-center gap-2'>
              <div className='flex bg-primary p-2 rounded-md items-center gap-2'>
                <Home className='h-4 w-4 md:w-5 md:h-5 text-white ' />
              </div>
              <div className='flex flex-col gap-[1px]'>
                <h2 className='text-lg font-semibold'>إضافة مشروع جديد</h2>
                <p className='text-sm text-muted-foreground'>أدخل تفاصيل المشروع العقاري الجديد بدقة</p>
              </div>
            </DialogTitle>

            <DialogDescription dir="rtl">
              <div dir='rtl' className="space-y-6  mt-4">
                <CustomInput name="project_name" placeholder="إسم المشروع" rules={{ required: "هذا الحقل مطلوب" }} />
                <div className='flex w-full  flex-col gap-2'>
                  <Label>نوع المشروع</Label>
                  <SelectBox name="project_type" placeholder="نوع المشروع" options={PROJECT_TYPES} rules={{ required: "هذا الحقل مطلوب" }} />
                </div>
                <div className='flex w-full  items-center gap-3'>
                  <div className='flex w-full flex-col gap-2'>
                    <label>حالة المشروع</label>
                    <SelectBox name='project_status' options={PROJECT_STATUS} placeholder="حالة المشروع" rules={{ required: "هذا الحقل مطلوب" }} />
                  </div>
                  {/* <CustomInput type="date" name="project-delivery-date"  placeholder="تاريخ التسليم" rules={{required:"هذا الحقل مطلوب"}}/> */}
                </div>
                <div className='flex w-full gap-4' >
                  <div className='w-[60%]'>
                    <CustomInput
                      name="project_location"
                      placeholder="الموقع"
                      rules={{ required: "هذا الحقل مطلوب" }} />
                  </div>
                  <CustomInput type='number' className='w-[15%]' name='location_lat' placeholder='خطوط العرض' rules={{ required: "هذا الحقل مطلوب" }} />
                  <CustomInput type='number' className='w-[15%]' name='location_lng' placeholder='خطوط الطول' rules={{ required: "هذا الحقل مطلوب" }} />
                </div>
                <div className='grid  w-full grid-cols-4 gap-4'>
                  <div className='col-span-1'>
                    <CustomInput className='w-full' type="date" name="project_start_date"
                      placeholder="تاريخ البدء" rules={{
                        required: "هذا الحقل مطلوب", validate: (value) => {
                          const selectedDate = new Date(value);
                          const today = new Date();
                          selectedDate.setHours(0, 0, 0, 0);
                          today.setHours(0, 0, 0, 0);
                          return (
                            selectedDate >= today ||
                            "تاريخ بداية المشروع لا يمكن أن يكون في الماضي"
                          );
                        },
                      }}
                    />
                  </div>
                  <div className='col-span-1'>
                    <CustomInput className='w-full'
                      type="date" name="project_delivery_date"
                      placeholder="تاريخ التسليم" rules={{
                        required: "هذا الحقل مطلوب",
                        validate: (value) => {
                          const startDate = methods.watch("project_start_date");

                          return (
                            new Date(value) > new Date(startDate) ||
                            "تاريخ التسليم يجب أن يكون بعد تاريخ بداية المشروع"
                          );
                        },

                      }} />
                  </div>
                </div>
                <div>
                  <CustomInput name="project_manager" placeholder="مدير المشروع" rules={{ required: "هذا الحقل مطلوب" }} />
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
                type='button'
                className='bg-secondary hover:text-white border-card-foreground text-card-foreground px-4 py-2 rounded-lg'
                onClick={closeProjectModal}>إلغاء</CustomButton>
            </div>
          </DialogFooter>
        </form>
      </FormProvider>
    </ModalLayout>
  )
}

export default AddNewProject