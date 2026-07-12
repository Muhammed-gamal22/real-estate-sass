import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { postData } from "@/services/services";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
 import { useTokenStore } from "@/store/services/token-store";
import { toast } from "sonner";
import { useEffect } from "react";
import { AxiosError } from "axios";
import { ErrorResponse } from "@/types";

type LoginForm = {
  user_email: string;
  user_password: string;
  company_id: string;
};

export default function Login() {
  const { setToken } = useTokenStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const params = useParams();
  useEffect(() => {
  const token = searchParams.get("token");
    if (token) {
       localStorage.setItem("token", token);
       setToken(token);
  }
}, [params.id]);

  const { mutate ,isPending} = useMutation({
    mutationFn: async (data: LoginForm) => postData("/auth/login", data),
    onSuccess: (response) => {
      localStorage.setItem("token", response.token);
       if(response.token){
        setToken(response.token);
        // navigate("/hq");
       }
      
    },
    onError: (error: AxiosError<ErrorResponse>) => {
        toast.error(error?.response?.data?.message || error.message);
    },
  });
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    defaultValues: {
      user_email: "",
      user_password: "",
      company_id: "",
    },
  });

  const onSubmit = async (data: LoginForm) => {
    console.log(params?.id);
     await mutate({
      ...data,
      company_id: params?.id || "",
     });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-2xl flex gap-2 flex-col items-center justify-center font-bold">
            <img
              src="../public/building-2.png"
              alt="Logo"
              className="h-10 w-10 object-contain"
            />
            <h2>Admin Login</h2>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            <div className="space-y-2">
              <Label htmlFor="email">البريد الإلكتروني</Label>

              <Input
                id="email"
                type="email"
                placeholder="البريد الإلكتروني"
                {...register("user_email", {
                  required: "البريد الإلكتروني مطلوب",
                  pattern: {
                    value:
                      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "الرجاء إدخال بريد إلكتروني صالح",
                  },
                })}
              />

              {errors.user_email && (
                <p className="text-sm text-destructive">
                  {errors.user_email.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                type="password"
                placeholder="كلمة المرور"
                {...register("user_password", {
                  required: "كلمة المرور مطلوبة",
                  minLength: {
                    value: 6,
                    message:
                      "كلمة المرور يجب أن تكون على الأقل 6 أحرف",
                  },
                })}
              />

              {errors.user_password && (
                <p className="text-sm text-destructive">
                  {errors.user_password.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
            >
              {isPending ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}