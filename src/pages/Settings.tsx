import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Bell, Shield, Palette, Globe } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
import { useParams } from "react-router-dom";
import CustomInput from "@/customs/Input";
import { FormProvider, useForm } from "react-hook-form";
import SettingsCardLayout from "@/Layouts/SettingsCardLayout";
import GeneralContent from "@/components/SettingsTabs/GeneralContent";
import SecurityContent from "@/components/SettingsTabs/SecurityContent";
import WebsiteContent from "@/components/SettingsTabs/WebsiteContent/WebsiteContent";
const TABS = [
  { label: "معلومات الشركة", icon: Building2 },
  // { label: "الإشعارات", icon: Bell },
  { label: "الأمان", icon: Shield },
  { label: "إعدادات الموقع", icon: Globe },
  // { label: "المظهر", icon: Palette },
]
const Settings = () => {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0)
  const { data: resData } = useQuery({
    queryKey: ["profile"],
    queryFn: () => getData(`/profile`),
  })
  const [tab, setTab] = useState("general")

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-foreground">الإعدادات</h2>
        <p className="text-sm text-muted-foreground mt-1">إدارة إعدادات المنصة</p>
      </div>

      <Tabs defaultValue="معلومات الشركة" dir="rtl">
        <TabsList className="flex-wrap">
          {TABS.map((tab) => (
            <TabsTrigger key={tab.label} value={tab.label} className="gap-2">
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="معلومات الشركة">
          <GeneralContent />
        </TabsContent>
        <TabsContent value="الأمان">
          <SecurityContent />
        </TabsContent>
        <TabsContent value="إعدادات الموقع">
          <WebsiteContent />
        </TabsContent>
        {/* 
        <TabsContent value="الإشعارات">
          <div className="glass-card rounded-xl p-6 space-y-6">
            <h3 className="font-heading font-semibold text-foreground text-lg">إعدادات الإشعارات</h3>
            <div className="space-y-4">
              {[
                { label: "إشعارات العملاء الجدد", desc: "تلقي إشعار عند إضافة عميل محتمل جديد", default: true },
                { label: "إشعارات المبيعات", desc: "تلقي إشعار عند إتمام صفقة بيع", default: true },
                { label: "إشعارات البريد الإلكتروني", desc: "إرسال ملخص يومي بالبريد الإلكتروني", default: false },
                { label: "إشعارات SMS", desc: "إرسال رسائل نصية للتنبيهات الهامة", default: false },
                { label: "إشعارات التقارير", desc: "تلقي تقرير أسبوعي تلقائي", default: true },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch defaultChecked={item.default} />
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="الأمان">
          <div className="glass-card rounded-xl p-6 space-y-6">
            <h3 className="font-heading font-semibold text-foreground text-lg">إعدادات الأمان</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>كلمة المرور الحالية</Label>
                <Input type="password" placeholder="********" />
              </div>
              <div />
              <div className="space-y-2">
                <Label>كلمة المرور الجديدة</Label>
                <Input type="password" placeholder="كلمة مرور جديدة" />
              </div>
              <div className="space-y-2">
                <Label>تأكيد كلمة المرور</Label>
                <Input type="password" placeholder="تأكيد كلمة المرور" />
              </div>
            </div>
            <div className="space-y-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">المصادقة الثنائية (2FA)</p>
                  <p className="text-xs text-muted-foreground">تفعيل طبقة أمان إضافية</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">تسجيل الخروج التلقائي</p>
                  <p className="text-xs text-muted-foreground">بعد 30 دقيقة من عدم النشاط</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>
            <Button>تحديث الأمان</Button>
          </div>
        </TabsContent>

        <TabsContent value="المظهر">
          <div className="glass-card rounded-xl p-6 space-y-6">
            <h3 className="font-heading font-semibold text-foreground text-lg">المظهر والتخصيص</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">الوضع الداكن</p>
                  <p className="text-xs text-muted-foreground">تفعيل المظهر الداكن</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <p className="text-sm font-medium text-foreground">شريط جانبي مدمج</p>
                  <p className="text-xs text-muted-foreground">تصغير الشريط الجانبي تلقائياً</p>
                </div>
                <Switch />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground mb-3">اللون الرئيسي</p>
                <div className="flex gap-3">
                  {["bg-[hsl(215,80%,52%)]", "bg-[hsl(152,60%,42%)]", "bg-[hsl(280,60%,55%)]", "bg-[hsl(30,85%,55%)]", "bg-[hsl(0,72%,51%)]"].map((color, i) => (
                    <button onClick={() => {
                      setSelectedColorIndex(i)
                      document.documentElement.style.setProperty("--primary", color.split("").slice(8, color.length - 2).join(""));
                      document.documentElement.style.setProperty("--sidebar-primary", color.split("").slice(8, color.length - 2).join(""));
                    }} key={i} className={`w-8 h-8 rounded-full ${color} ${i === selectedColorIndex ? "ring-2 ring-offset-2 ring-primary" : ""}`} />
                  ))}
                </div>


              </div>
            </div>
          </div>
        </TabsContent> */}
      </Tabs>
    </div>

  );
};

export default Settings;
