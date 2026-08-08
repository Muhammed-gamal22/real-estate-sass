import { Info, Image as ImageIcon, Camera, FileUp, ListMinus, X, Loader2Icon } from "lucide-react"
import CardLayout from '@/Layouts/CardLayout'
import CustomInput from "@/customs/Input"
import { FormProvider, useForm } from "react-hook-form";
import SelectBox from "@/customs/SelectBox";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getData, patchData } from "@/services/services";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import CustomButton from "@/customs/Button";
import { PropertyType } from "@/types";
import { useToast } from "@/hooks/use-toast";
import { InputFile } from "@/customs/InputFile";

const EditProperty = () => {
  const { propertyId } = useParams()
  const queryClient = useQueryClient()
  const { data: propertyStatusRes } = useQuery({
    queryKey: ["propertyStatus"],
    queryFn: () => getData(`properties/property_status`)
  })
  const methods = useForm<PropertyType>({
    mode: "onChange",
    defaultValues: {
      property_name: "",
      property_location: "",
      property_type: "",
      property_status: "",
      property_location_lat: 0,
      property_location_lng: 0,
      property_description: "",
      property_beds: 0,
      property_baths: 0,
      property_space: 0,
      property_price: 0,
      property_photos: undefined,
    },
  });

  const propertyStatusOptions = propertyStatusRes?.propertyStatus?.map((status: string) => ({
    value: status,
    label: status
  })) || []
  const { data: resData } = useQuery({
    queryKey: ["property", propertyId],
    queryFn: () => getData(`/properties/${propertyId}`),
  })
  const { mutateAsync: deletePropertyImage } = useMutation({
    mutationFn: (body: { property_id: string, public_id: string }) => patchData(`/properties/images`, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["property", propertyId] })
    }
  })
  const { mutateAsync: updateProperty, isPending } = useMutation({
    mutationFn: (data: FormData) =>
      patchData(`/properties/${propertyId}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["property", propertyId],
      });
      methods.setValue("property_photos", undefined)
      toast({
        title: "تم تحديث العقار بنجاح",
      });
    },
  });
  const { toast } = useToast()
  const property = resData?.property || {}



  useEffect(() => {
    if (!property?._id) return;

    methods.reset({
      property_name: property.property_name ?? "",
      property_location: property.property_location ?? "",
      property_type: property.property_type ?? "",
      property_status: property.property_status ?? "",
      property_location_lat: property.property_location_lat ?? 0,
      property_location_lng: property.property_location_lng ?? 0,
      property_description: property.property_description ?? "",
      property_beds: property.property_beds ?? 0,
      property_baths: property.property_baths ?? 0,
      property_space: property.property_space ?? 0,
      property_price: property.property_price ?? 0,
      property_photos: undefined,
    });
  }, [property, methods]);


  const onSubmit = async (data: PropertyType) => {
    const formData = new FormData();

    formData.append("property_name", data.property_name);
    formData.append("property_location", data.property_location);
    formData.append("property_type", data.property_type);
    formData.append("property_status", data.property_status);
    formData.append(
      "property_location_lat",
      String(data.property_location_lat)
    );
    formData.append(
      "property_location_lng",
      String(data.property_location_lng)
    );
    formData.append("property_description", data.property_description);
    formData.append("property_beds", String(data.property_beds));
    formData.append("property_baths", String(data.property_baths));
    formData.append("property_space", String(data.property_space));
    formData.append("property_price", String(data.property_price));

    if (data.property_photos) {
      Array.from(data.property_photos as unknown as FileList).forEach((file) => {
        formData.append("property_photos", file);
      });
    }

    await updateProperty(formData as FormData);
  };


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
              <CustomInput name="property_name" placeholder="إسم العقار" rules={{ required: "هذا الحقل مطلوب" }} />
              <CustomInput name="property_location" placeholder="الموقع" rules={{ required: "هذا الحقل مطلوب" }} />
              <CustomInput name="property_type" placeholder="نوع العقار" rules={{ required: "هذا الحقل مطلوب" }} />
              <CustomInput name="property_description" placeholder="وصف العقار" rules={{ required: "هذا الحقل مطلوب" }} />
              <CustomInput name="property_beds" placeholder="عدد الغرف" rules={{ required: "هذا الحقل مطلوب" }} />
              <CustomInput name="property_baths" placeholder="عدد الحمامات" rules={{ required: "هذا الحقل مطلوب" }} />
              <CustomInput name="property_space" placeholder="المساحة (م²)" rules={{ required: "هذا الحقل مطلوب" }} />
              <CustomInput name="property_price" placeholder="السعر" rules={{ required: "هذا الحقل مطلوب" }} />
              <div className="flex flex-col gap-2">
                <span>حالة العقار</span>
                <SelectBox options={propertyStatusOptions} name="property_status" placeholder="حالة العقار" rules={{ required: "هذا الحقل مطلوب" }} />
              </div>
            </div>
          </CardLayout>
          <CardLayout className='p-8 mt-3'>
            <div className="flex items-center justify-between">
              <div className='flex items-center gap-2'>
                <ImageIcon className="text-primary w-[16px] h-[16px]" />
                <h2 className='text-sm font-bold'>معرض الصور</h2>
              </div>
            </div>
            <div className="grid mt-4 w-3/4 grid-cols-4 gap-6">
              {property?.property_photos?.map((photo: { url: string, public_id: string }, index: number) => (
                <div className="relative w-full h-[250px] rounded-lg object-cover" key={index}>
                  <img className="w-full h-[250px] rounded-lg object-cover" src={photo?.url} alt="" />
                  <button type="button" onClick={async () => {
                    if (property.property_photos.length === 1) {
                      toast({
                        variant: "destructive",
                        title: "لابد ان يكون فى صورة واحدة على الاقل",
                      })
                      return
                    }
                    await deletePropertyImage({ property_id: property._id, public_id: photo.public_id })
                  }} className="absolute -top-2 -right-2 bg-red-500 p-2 rounded-full hover:bg-red-600 transition-all">
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              ))}
              <InputFile name="property_photos" multiple placeholder="إضافة المزيد من الصور" rules={{}} />
            </div>
          </CardLayout>
          <CardLayout className='p-8 mt-3' >
            <div className='flex items-center gap-2'>
              <ListMinus className="text-primary w-[16px] h-[16px]" />
              <h2 className='text-sm font-bold'>معلومات العقار</h2>
            </div>
            <textarea {...methods.register("property_description", { required: "هذا الحقل مطلوب" })} name="property_description" id="" className="w-full mt-6 h-[200px] border border-border rounded-lg p-2"></textarea>
          </CardLayout>
        </div>
        <div className="flex justify-center mt-4">
          <CustomButton type="submit" className="w-fit mx-auto">
            {isPending ? <Loader2Icon className="w-4 h-4 animate-spin" /> : "حفظ التعديلات"}
          </CustomButton>
        </div>
      </form>
    </FormProvider>
  )
}

export default EditProperty