

import {
    Phone,
    Mail,
    MapPin,
    Link,
    Building2,
    Plus,
    Trash2,
    Home,
    Users,
    Hotel,
    Warehouse,
    Store,
    Landmark,
    KeyRound,
    DoorOpen,
    BedDouble,
    Bath,
    Ruler,
    Layers3,
    UserRound,
    BriefcaseBusiness,
    Handshake,
    ShieldCheck,
    BadgeCheck,
    FileText,
    ClipboardList,
    Wallet,
    CircleDollarSign,
    TrendingUp,
    ChartNoAxesCombined,
} from "lucide-react";
import { features } from "process";
import { WebsiteSettingsType } from "./types";



export const realEstateIcons = [
    { name: "Building2", icon: Building2 },
    { name: "Home", icon: Home },
    { name: "Users", icon: Users },
    { name: "MapPin", icon: MapPin },
    { name: "Hotel", icon: Hotel },
    { name: "Warehouse", icon: Warehouse },
    { name: "Store", icon: Store },
    { name: "Landmark", icon: Landmark },
    { name: "KeyRound", icon: KeyRound },
    { name: "DoorOpen", icon: DoorOpen },
    { name: "BedDouble", icon: BedDouble },
    { name: "Bath", icon: Bath },
    { name: "Ruler", icon: Ruler },
    { name: "Layers3", icon: Layers3 },
    { name: "UserRound", icon: UserRound },
    { name: "BriefcaseBusiness", icon: BriefcaseBusiness },
    { name: "Handshake", icon: Handshake },
    { name: "ShieldCheck", icon: ShieldCheck },
    { name: "BadgeCheck", icon: BadgeCheck },
    { name: "FileText", icon: FileText },
    { name: "ClipboardList", icon: ClipboardList },
    { name: "Wallet", icon: Wallet },
    { name: "CircleDollarSign", icon: CircleDollarSign },
    { name: "TrendingUp", icon: TrendingUp },
    { name: "ChartNoAxesCombined", icon: ChartNoAxesCombined },
];

export const items = [
    {
        title: "بيع العقارات",
        description: "تسويق وبيع الفلل والشقق والأراضى مع تقييم سعرى دقيق وجولات معاينة منظّمة.",
        icon: "Home",
        features: [
            { title: "تقييم مجانى للعقار" },
            { title: "تصوير احترافى وعرض مميز" },
            { title: "إتمام الإفراغ والتوثيق" }
        ]
    },
    {
        title: "الإيجار",
        description: "إيجار سكنى وتجارى بعقود موثّقة، مع مطابقة سريعة بين المالك والمستأجر.",
        icon: "KeyRound",
        features: [
            { title: "عقود إيجار موثّقة" },
            { title: "تحصيل الإيجار ومتابعته" },
            { title: "معاينات مرنة" }
        ]
    }, {
        title: "إدارة الأملاك",
        description: "ندير عقارك بالكامل: الصيانة، التحصيل، المستأجرين والتقارير الشهرية.",
        icon: "Building2",
        features: [
            { title: "صيانة دورية وطارئة" },
            { title: "تقرير شهرى للمالك" },
            { title: "متابعة المستأجرين" }
        ]
    }

]

