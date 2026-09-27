import SettingsCardLayout from '@/Layouts/SettingsCardLayout'
import ImageUploadBox from '@/customs/ImageUploadBox'
import { getData } from '@/services/services';
import { useQuery } from '@tanstack/react-query';
import { WebsiteSettingsType } from "@/types";
import useSettingsStore from '@/store/models/settings-store';
const LogoLayout = () => {
    const { logoFile, setLogoFile } = useSettingsStore();
    const {
        data: resData,
    } = useQuery({
        queryKey: ["website-settings"],
        staleTime: Infinity,
        queryFn: () => getData("/website-settings"),
    });

    const settings: WebsiteSettingsType =
        resData?.websiteSettings || {};
    return (
        < SettingsCardLayout
            cardTitle="شعار الشركة (Logo)"
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <ImageUploadBox
                    label="شعار الشركة"
                    currentUrl={
                        settings?.logo?.url || "/building-2.png"
                    }
                    onUpload={(file) =>
                        setLogoFile(file)
                    }
                    aspect="1/1"
                />

                <div className="space-y-3 text-sm text-muted-foreground">
                    <p className="font-medium text-foreground">
                        إرشادات الشعار
                    </p>

                    <ul className="space-y-1 list-disc list-inside">
                        <li>
                            الحجم المقترح:
                            400×400 بكسل
                        </li>

                        <li>
                            الصيغ المدعومة:
                            PNG، JPG، SVG
                        </li>

                        <li>
                            يُفضل خلفية
                            شفافة (PNG)
                        </li>

                        <li>
                            الحجم الأقصى:
                            2 ميجابايت
                        </li>
                    </ul>
                </div>
            </div>
        </SettingsCardLayout >
    )
}

export default LogoLayout