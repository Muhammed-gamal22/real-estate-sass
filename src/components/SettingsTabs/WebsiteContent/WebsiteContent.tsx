import { useEffect, useRef, useState } from "react";
import {
    useForm,
    FormProvider,
} from "react-hook-form";

import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import { getData, patchData, api } from "@/services/services";
import CustomButton from "@/customs/Button";
import { toast } from "sonner";
import { WebsiteSettingsType } from "@/types";
import useSettingsStore from "@/store/models/settings-store";
import LogoLayout from "./LogoLayout";
import HomeLayout from "./HomeLayout";
import StaticsLayout from "./StaticsLayout";
import ContactLayout from "./ContactLayout";
import ServicesLayout from "./ServicesLayout";
import AboutLayout from "./AboutLayout";
import StoryLayout from "./StoryLayout";
import SocialLayout from "./SocialLayout";
import { items } from "@/constants";
// const PRESET_COLORS = [
//     {
//         label: "أزرق",
//         primary: "#2563eb",
//         secondary: "#0f172a",
//         accent: "#f59e0b",
//     },
//     {
//         label: "أخضر",
//         primary: "#16a34a",
//         secondary: "#052e16",
//         accent: "#f97316",
//     },
//     {
//         label: "بنفسجي",
//         primary: "#7c3aed",
//         secondary: "#1e1b4b",
//         accent: "#ec4899",
//     },
//     {
//         label: "أحمر",
//         primary: "#dc2626",
//         secondary: "#1c0000",
//         accent: "#fbbf24",
//     },
//     {
//         label: "رمادي",
//         primary: "#374151",
//         secondary: "#111827",
//         accent: "#6366f1",
//     },
// ];




function ColorPicker({
    label,
    value,
    onChange,
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
}) {
    return (
        <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-border cursor-pointer shadow-sm">
                <div
                    className="w-full h-full"
                    style={{ backgroundColor: value }}
                />

                <input
                    type="color"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
            </div>

            <div>
                <p className="text-xs text-muted-foreground">
                    {label}
                </p>

                <p className="text-sm font-mono font-medium">
                    {value}
                </p>
            </div>
        </div>
    );
}



const WebsiteContent = () => {
    const {
        logoFile,
        setLogoFile,
        heroFile,
        setHeroFile,
        aboutFile,
        setAboutFile
    } = useSettingsStore();
    const queryClient = useQueryClient();

    const [isSavingImages, setIsSavingImages] = useState(false);
    const {
        data: resData,
        isLoading,
    } = useQuery({
        queryKey: ["website-settings"],
        staleTime: Infinity,
        queryFn: () => getData("/website-settings"),
    });

    const settings: WebsiteSettingsType =
        resData?.websiteSettings || {};
    console.log(settings.hero)
    const form = useForm<WebsiteSettingsType>({
        defaultValues: {
            colors: {
                primary: "#2563eb",
                secondary: "#0f172a",
                accent: "#f59e0b",
            },

            hero: {
                title: "ابحث عن منزل أحلامك بين أفخم العقارات",
                subtitle: "فلل، شقق، بنتهاوس ومشاريع تطويرية  — مع مستشار عقارى يرافقك خطوة بخطوة.",
            },

            about: {
                title: "شركة عقاري للتطوير والتسويق العقارى",
                description: "نبيع ونؤجر وندير عقارات سكنية وتجارية ونطوّر مشاريع متكاملة.",
            },

            social_links: {
                facebook: "",
                instagram: "",
                twitter: "",
                linkedin: "",
                youtube: "",
                whatsapp: "",
            },

            contact_info: {
                phone: "",
                email: "",
                address: "",
                website: "",
            },

            statistics: {
                property_for_sale: 4,
                happy_customer: 200,
                year_of_experience: 40,
                good_property_buy: 400,
                year_of_establishment: 2015,
            },

            services: {
                title: "كل ما تحتاجه عقارياً فى مكان واحد",
                description: "من البيع والإيجار وإدارة الأملاك، إلى الاستشارة الاستثمارية والتطوير والتمويل — فريقنا بيتابع معك كل خطوة.",
                items: items,
            },
            story: {
                title: "18 سنة فى السوق العقارى",
                subtitle: "بدأنا عام 2008 بمكتب صغير فى الرياض وصفقة واحدة. اليوم صار عندنا محفظة تضم أكثر من 1,200 عقار معروض، ومشاريع تطوير قائمة فى ثلاث مدن، وفريق من المستشارين والمهندسين ومسؤولى إدارة الأملاك.",
                description: "مبدأنا واحد: العقار الصح للعميل الصح بالسعر الصح — ومتابعة بعد البيع مش بس لحد التوقيع.",
            },
        },
    });
    useEffect(() => {
        if (
            settings &&
            Object.keys(settings).length > 0
        ) {
            form.reset({
                colors: settings.colors || {
                    primary: "#2563eb",
                    secondary: "#0f172a",
                    accent: "#f59e0b",
                },

                hero: {
                    title: settings.hero?.title || "ابحث عن منزل أحلامك بين أفخم العقارات",
                    subtitle:
                        settings.hero?.subtitle || "فلل، شقق، بنتهاوس ومشاريع تطويرية  — مع مستشار عقارى يرافقك خطوة بخطوة.",
                },

                about: {
                    title: settings.about?.title || "شركة عقاري للتطوير والتسويق العقارى",
                    description:
                        settings.about?.description || "نبيع ونؤجر وندير عقارات سكنية وتجارية ونطوّر مشاريع متكاملة.",
                },

                social_links:
                    settings.social_links || {},

                contact_info:
                    settings.contact_info || {},

                statistics: {
                    property_for_sale:
                        settings.statistics?.property_for_sale ?? 4,

                    happy_customer:
                        settings.statistics?.happy_customer ?? 200,

                    year_of_experience:
                        settings.statistics?.year_of_experience ?? 40,

                    good_property_buy:
                        settings.statistics?.good_property_buy ?? 400,

                    year_of_establishment:
                        settings.statistics?.year_of_establishment ?? 2015,
                },

                story:
                    settings.story || {
                        title: "18 سنة فى السوق العقارى",
                        subtitle: "بدأنا عام 2008 بمكتب صغير فى الرياض وصفقة واحدة. اليوم صار عندنا محفظة تضم أكثر من 1,200 عقار معروض، ومشاريع تطوير قائمة فى ثلاث مدن، وفريق من المستشارين والمهندسين ومسؤولى إدارة الأملاك.",
                        description: "مبدأنا واحد: العقار الصح للعميل الصح بالسعر الصح — ومتابعة بعد البيع مش بس لحد التوقيع.",
                    },
                services: {
                    title:
                        settings.services?.title || "كل ما تحتاجه عقارياً فى مكان واحد",

                    description:
                        settings.services?.description || "من البيع والإيجار وإدارة الأملاك، إلى الاستشارة الاستثمارية والتطوير والتمويل — فريقنا بيتابع معك كل خطوة.",
                    items:
                        settings.services?.items?.length
                            ? settings.services.items
                            : items,
                },
            });
        }
    }, [resData]);
    const {
        mutate,
        isPending,
    } = useMutation({
        mutationFn: (
            data: WebsiteSettingsType
        ) => patchData("/website-settings", data),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["website-settings"],
            });

            toast.success(
                "تم حفظ إعدادات الموقع"
            );
        },

        onError: () => {
            toast.error(
                "حدث خطأ أثناء الحفظ"
            );
        },
    });

    const uploadImage = async (
        file: File,
        endpoint: string,
        fieldName: string
    ) => {
        const formData = new FormData();

        formData.append(fieldName, file);

        const res = await api.patch(
            endpoint,
            formData,
            {
                headers: {
                    "Content-Type":
                        "multipart/form-data",
                },
            }
        );

        return res.data;
    };
    const handleSubmit = async (
        data: WebsiteSettingsType
    ) => {
        console.log(JSON.stringify(data.services, null, 2));
        mutate(data);
        if (
            logoFile ||
            heroFile ||
            aboutFile
        ) {
            setIsSavingImages(true);

            try {
                const uploads = [];

                if (logoFile) {
                    uploads.push(
                        uploadImage(
                            logoFile,
                            "/website-settings/logo",
                            "logo"
                        )
                    );
                }

                if (heroFile) {
                    uploads.push(
                        uploadImage(
                            heroFile,
                            "/website-settings/hero-image",
                            "hero_image"
                        )
                    );
                }

                if (aboutFile) {
                    uploads.push(
                        uploadImage(
                            aboutFile,
                            "/website-settings/about-image",
                            "about_image"
                        )
                    );
                }

                await Promise.all(uploads);

                queryClient.invalidateQueries({
                    queryKey: ["website-settings"],
                });

                toast.success(
                    "تم رفع الصور بنجاح"
                );
            } catch {
                toast.error(
                    "حدث خطأ أثناء رفع الصور"
                );
            } finally {
                setIsSavingImages(false);

                setLogoFile(null);
                setHeroFile(null);
                setAboutFile(null);
            }
        }
    };


    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-20 text-muted-foreground">
                جاري التحميل...
            </div>
        );
    }



    return (
        <FormProvider {...form}>
            <form
                onSubmit={form.handleSubmit(
                    handleSubmit
                )}
                className="space-y-6"
                dir="rtl"
            >
                <LogoLayout />
                <HomeLayout />
                <StaticsLayout />
                <ContactLayout />
                <SocialLayout />
                <ServicesLayout form={form} />
                <AboutLayout />
                <StoryLayout />
                <div className="flex justify-end gap-3">
                    <CustomButton
                        type="submit"
                        disabled={
                            isPending ||
                            isSavingImages
                        }
                    >
                        {isPending ||
                            isSavingImages
                            ? "جاري الحفظ..."
                            : "حفظ إعدادات الموقع"}
                    </CustomButton>
                </div>
            </form>
        </FormProvider>
    );
};

export default WebsiteContent;