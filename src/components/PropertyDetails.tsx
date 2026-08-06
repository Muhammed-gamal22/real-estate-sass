import CustomButton from "@/customs/Button";
import { Trash2, Pencil, MapPin, AreaChart } from "lucide-react";
import PropertyGallery from "./PropertyGallery";
import CardLayout from "@/Layouts/CardLayout";
import { useNavigate, useParams } from "react-router-dom";
import { deleteData, getData } from "@/services/services";
import { useMutation, useQuery } from "@tanstack/react-query";
import { PropertyType } from "@/types";
import CustomLoader from "@/customs/CustomLoader";
const PropertyDetails = () => {
    const { id, propertyId } = useParams()
    const { data: propertyResponse, isLoading } = useQuery({
        queryKey: ["property", propertyId],
        queryFn: () => getData(`/properties/${propertyId}`)
    })
    const property = propertyResponse?.property || {} as PropertyType;
    const navigate = useNavigate()
    const { mutateAsync: deleteProperty, isPending } = useMutation({
        mutationFn: () => deleteData(`/properties/${propertyId}`),
        onSuccess: () => {
            navigate(`/companies/${id}/properties`)
        }
    })
    return (
        isLoading ?
            <div className="flex justify-center w-full h-full items-center">
                <CustomLoader />
            </div>
            :
            <div className="flex gap-20">
                <div className="w-[60%] flex flex-col gap-8">
                    <div className="flex gap-4">
                        <CustomButton onClick={() => {
                            deleteProperty()
                        }} disabled={isPending} className="bg-white flex hover:bg-red-500 hover:text-white text-red-500">
                            <Trash2 />
                            <span >حذف</span>
                        </CustomButton>
                        <CustomButton onClick={() => {
                            navigate(`/companies/${id}/properties/${property?._id}/edit`)
                        }} className="bg-white text-sidebar-accent hover:text-white">
                            <Pencil />
                            <span>تعديل العقار</span>
                        </CustomButton>
                    </div>
                    <PropertyGallery images={property?.property_photos?.map((photo: { url: string; public_id: string; }) => photo.url) || []} />
                    <div>
                        <CardLayout>
                            <div className="flex  flex-col gap-4">
                                <h2 className="text-xl font-bold">{property?.property_name}</h2>
                                <p className="text-sm">{property?.property_description}</p>
                            </div>
                        </CardLayout>
                    </div>

                </div>
                <div className="w-[25%] flex  flex-col gap-8">
                    <div className="flex gap-4">
                        <div className="p-2 bg-primary text-primary-foreground  w-[60px] h-[40px] rounded-2xl flex items-center justify-center">متاح</div>
                        <div className="flex flex-col gap-2">
                            <h2 className="text-xl font-bold">{property?.property_name}</h2>
                            <div className="flex items-center gap-2">
                                <MapPin />
                                <p className="text-[12px]">{property?.property_location}</p>
                            </div>
                        </div>
                    </div>
                    <CardLayout>
                        <div className="flex p-4  flex-col gap-1">
                            <span className="text-sm font-bold">سعر البيع</span>
                            <p className="text-3xl font-bold text-primary">{Number(property?.property_price).toLocaleString('en-US', { style: 'currency', currency: 'SAR' })}</p>
                        </div>
                    </CardLayout>
                    <div className="flex  gap-4">

                        <CardLayout className="flex-1">
                            <div className="flex p-4  flex-col gap-1">
                                <span className="text-[20px] font-bold">غرف نوم</span>
                                <p className="text-[30px] font-bold text-primary">{property?.property_beds}</p>
                            </div>
                        </CardLayout>
                        <CardLayout className="flex-1">
                            <div className="flex p-4  flex-col gap-1">
                                <span className="text-[20px] font-bold"> حمام</span>
                                <p className="text-[30px] font-bold text-primary">{property?.property_baths}</p>
                            </div>
                        </CardLayout>
                    </div>
                    <div>
                        <CardLayout>
                            <div className="flex p-4  flex-col gap-1">
                                <span className="text-[20px] font-bold">مساحة العقار</span>
                                <p className="text-[20px] font-bold text-primary">{property?.property_space} م2</p>
                            </div>
                        </CardLayout>
                        {/* <ReactMap/> */}
                    </div>

                </div>
            </div>
    )
}
export default PropertyDetails