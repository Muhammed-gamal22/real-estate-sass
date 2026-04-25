import CustomButton from "@/customs/Button";
import { Trash2, Pencil, MapPin,AreaChart } from "lucide-react";
import PropertyGallery from "./PropertyGallery";
import CardLayout from "@/Layouts/CardLayout";
const PropertyDetails = () => {
    return (
        <div className="flex gap-20">
            <div className="w-[60%] flex flex-col gap-8">
                <div className="flex gap-4">
                    <CustomButton className="bg-white flex hover:bg-red-500 hover:text-white text-red-500">
                        <Trash2 />
                        <span >حذف</span>
                    </CustomButton>
                    <CustomButton  className="bg-white text-sidebar-accent hover:text-white">
                        <Pencil />
                        <span>تعديل العقار</span>
                   </CustomButton>
                </div>
                <PropertyGallery/>
                <div>
                <CardLayout>
                    <div className="flex  flex-col gap-4">
                    <h2 className="text-xl font-bold">وصف العقار</h2>
                    <p className="text-sm">هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة. هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة. هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة. هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة.</p>
                    </div>
                </CardLayout>
                </div>

                <div>
                <CardLayout>
                    <div className="flex  flex-col gap-4">
                    <h2 className="text-xl font-bold">وصف العقار</h2>
                    <p className="text-sm">هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة. هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة. هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة. هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة.</p>
                    </div>
                </CardLayout>
                </div>

            </div>
            <div className="w-[25%] flex  flex-col gap-8">
                <div className="flex gap-4">
                    <div className="p-2 bg-primary text-primary-foreground  w-[60px] h-[40px] rounded-2xl flex items-center justify-center">متاح</div>
                    <div className="flex flex-col gap-2">
                         <h2 className="text-xl font-bold">فيلا فاخرة في حي النرجس</h2>
                        <div className="flex items-center gap-2">
                        <MapPin/>
                        <p className="text-[12px]">الرياض,المملكة العربية السعودية</p>
                        </div>
                    </div>
                </div>
                <CardLayout>
                    <div className="flex p-4  flex-col gap-1">
                        <span className="text-sm font-bold">سعر البيع</span>
                        <p className="text-3xl font-bold text-primary">2,500,000 ريال سعودي</p>
                    </div>
                </CardLayout>
                <div className="flex  gap-4">
                
                <CardLayout className="flex-1">
                    <div className="flex p-4  flex-col gap-1">
                        <span className="text-[20px] font-bold">غرف نوم</span>
                        <p className="text-[30px] font-bold text-primary">5</p>
                    </div>
                </CardLayout>
                <CardLayout className="flex-1">
                    <div className="flex p-4  flex-col gap-1">
                        <span className="text-[20px] font-bold"> حمام</span>
                        <p className="text-[30px] font-bold text-primary">2</p>
                    </div>
                </CardLayout>
                </div>
                <div>
                <CardLayout>
                    <div className="flex p-4  flex-col gap-1">
                        <span className="text-[20px] font-bold">مساحة العقار</span>
                        <p className="text-[20px] font-bold text-primary">400 م2</p>
                    </div>
                </CardLayout>
                 {/* <ReactMap/> */}
                </div>

            </div>
        </div>
    )
}
export default PropertyDetails