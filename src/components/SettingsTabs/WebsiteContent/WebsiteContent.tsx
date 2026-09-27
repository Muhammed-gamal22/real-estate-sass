import { useEffect, useRef, useState } from "react";
import {
    useForm,
    FormProvider,
    Controller,
    useFieldArray,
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
    const form = useForm<WebsiteSettingsType>({
        defaultValues: {
            colors: {
                primary: "#2563eb",
                secondary: "#0f172a",
                accent: "#f59e0b",
            },

            hero: {
                title: "",
                subtitle: "",
            },

            about: {
                title: "",
                description: "",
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
                property_for_sale: 0,
                happy_customer: 0,
                year_of_experience: 0,
                good_property_buy: 0,
                year_of_establishment: 2015,
            },

            services: {
                title: "",
                description: "",
                items: [],
            },
            story: {
                title: "",
                subtitle: "",
                description: "",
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
                    title: settings.hero?.title || "",
                    subtitle:
                        settings.hero?.subtitle || "",
                },

                about: {
                    title: settings.about?.title || "",
                    description:
                        settings.about?.description || "",
                },

                social_links:
                    settings.social_links || {},

                contact_info:
                    settings.contact_info || {},

                statistics:
                    settings.statistics || {},

                story:
                    settings.story || {},
                services: {
                    title:
                        settings.services?.title || "",

                    description:
                        settings.services?.description || "",

                    items:
                        settings.services?.items || [],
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