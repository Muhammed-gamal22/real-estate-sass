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
import { ProjectType, UnitType } from '@/types'
import { useEffect } from 'react'


const AddNewUnit = ({ unitId, setUnitId }: {
    unitId: string,
    setUnitId: (unitId: string) => void
}) => {
    const { isOpenUnitModal, closeUnitModal } = useModalStore();
    const methods = useForm({
        defaultValues: {
            unit_name: "",
            project_name: "",
            unit_status: "",
            unit_type: "",
            unit_space: "",
            unit_price: "",
        },
    });

    const { mutate: updateUnit } = useMutation({
        mutationFn: (data: UnitType) => patchData(`units/${unitId}`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["units"]
            })
            closeUnitModal();
        }
    })
    const { data: projectsNamesRes } = useQuery({
        queryKey: ["projectNames"],
        queryFn: () => getData("units/get-project-names"),
        staleTime: 0,
    });
    const project_names = projectsNamesRes?.project_names;
    const { data: unitStatusRes } = useQuery({
        queryKey: ["unit-status"],
        queryFn: () => getData("units/get-unit-status")
    })
    const queryClient = useQueryClient();
    const { mutate: addUnit } = useMutation({
        mutationFn: (data: UnitType) => postData("units", data),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["units"]
            })
            closeUnitModal();
        }
    })
    const unit_status = unitStatusRes?.unit_status || [];
    const onSubmit = async (data: UnitType) => {
        if (unitId) {
            updateUnit(data);
        } else {
            addUnit(data);
        }
    }

    const { data: unitDataRes } = useQuery({
        queryKey: ["units", unitId],
        queryFn: () => getData(`units/${unitId}`),
        enabled: !!unitId,
        staleTime: 0,
        gcTime: 0
    });

    const unitData = unitDataRes?.unit || {};
    useEffect(() => {
        if (unitId && unitData) {
            methods.reset({
                unit_name: unitData.unit_name,
                project_name: unitData.project_name,
                unit_status: unitData.unit_status,
                unit_type: unitData.unit_type,
                unit_space: unitData.unit_space,
                unit_price: unitData.unit_price,
            });
        } else {
            methods.reset({
                unit_name: "",
                project_name: "",
                unit_status: "",
                unit_type: "",
                unit_space: "",
                unit_price: "",
            });
        }
    }, [unitData, methods]);

    return (
        <ModalLayout open={isOpenUnitModal} onOpenChange={() => {
            setUnitId("");
            closeUnitModal();
        }} className="max-w-2xl w-full">
            <FormProvider {...methods}>
                <form key={unitId} onSubmit={methods.handleSubmit(onSubmit)}>
                    <div className='max-h-[600px] overflow-y-auto'>
                        <DialogTitle className='flex items-center gap-2'>
                            <div className='flex bg-primary p-2 rounded-md items-center gap-2'>
                                <Home className='h-4 w-4 md:w-5 md:h-5 text-white ' />
                            </div>
                            <div className='flex flex-col gap-[1px]'>
                                <h2 className='text-lg font-semibold'>{unitId ? "تعديل الوحدة" : "إضافة وحدة جديدة"}</h2>
                                <p className='text-sm text-muted-foreground'>{unitId ? "تعديل تفاصيل الوحدة العقارية" : "أدخل تفاصيل الوحدة العقارية الجديدة بدقة"}</p>
                            </div>
                        </DialogTitle>

                        <DialogDescription dir="rtl">
                            <div dir='rtl' className="space-y-6  mt-4">
                                <CustomInput name="unit_name" placeholder="إسم الوحدة" rules={{ required: "هذا الحقل مطلوب" }} />
                                <div className='flex w-full flex-col gap-2'>
                                    <label >إسم المشروع</label>
                                    <SelectBox
                                        name="project_name"
                                        placeholder="إسم المشروع"
                                        rules={{ required: "هذا الحقل مطلوب" }}
                                        options={project_names?.map((item: string) => ({
                                            value: item,
                                            label: item
                                        }))}
                                    />
                                </div>
                                <div className='flex w-full  items-center gap-3'>
                                    <div className='flex w-full flex-col gap-2'>
                                        <label >حالة الوحدة</label>
                                        <SelectBox name='unit_status' options={unit_status?.map((item: string) => ({
                                            value: item,
                                            label: item
                                        }))} placeholder="حالة الوحدة" rules={{ required: "هذا الحقل مطلوب" }} />
                                    </div>
                                    {/* <CustomInput type="date" name="project-delivery-date"  placeholder="تاريخ التسليم" rules={{required:"هذا الحقل مطلوب"}}/> */}
                                </div>
                                <div className='flex w-full gap-4' >
                                    <div className='w-[60%]'>
                                        <CustomInput
                                            name="unit_type"
                                            placeholder="نوع الوحدة"
                                            rules={{ required: "هذا الحقل مطلوب" }} />
                                    </div>
                                    <CustomInput type='number' className='w-[15%]'
                                        name='unit_space'
                                        placeholder='مساحة الوحدة'
                                        rules={{ required: "هذا الحقل مطلوب" }} />
                                    <CustomInput
                                        type='number'
                                        className='w-[15%]'
                                        name='unit_price'
                                        placeholder='سعر الوحدة'
                                        rules={{ required: "هذا الحقل مطلوب" }} />
                                </div>


                            </div>
                        </DialogDescription>
                    </div>
                    <DialogFooter className='flex mt-[30px] justify-start sm:justify-start ml-auto gap-3'>
                        <div className='flex justify-end w-full gap-3'>
                            <CustomButton
                                className='bg-primary text-white px-4 py-2 rounded-lg'
                                type="submit">{unitId ? "تعديل الوحدة" : "إضافة الوحدة"}</CustomButton>
                            <CustomButton
                                type='button'
                                className='bg-secondary hover:text-white border-card-foreground text-card-foreground px-4 py-2 rounded-lg'
                                onClick={() => {
                                    setUnitId("");
                                    closeUnitModal();
                                }}>إلغاء</CustomButton>
                        </div>
                    </DialogFooter>
                </form>
            </FormProvider>
        </ModalLayout>
    )
}

export default AddNewUnit