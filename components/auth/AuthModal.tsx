"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Eye, EyeOff, ShieldCheck, Crosshair, AlertTriangle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TacticalInput } from "@/components/ui/input";
import { TacticalButton } from "@/components/ui/tactical-button";
import {
  loginSchema,
  registerSchema,
  type LoginFormValues,
  type RegisterFormValues,
} from "@/lib/schemas/auth";
import { api, type OperatorUser } from "@/lib/api";
import { useAuth } from "@/components/providers/QueryProvider";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTab?: "login" | "register";
}

interface AuthResponse {
  user: OperatorUser;
  access: string;
  refresh: string;
}

export function AuthModal({
  open,
  onOpenChange,
  defaultTab = "login",
}: AuthModalProps) {
  const { setSession } = useAuth();
  const [activeTab, setActiveTab] = useState<"login" | "register">(defaultTab);
  const [showPassword, setShowPassword] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  React.useEffect(() => {
    setActiveTab(defaultTab);
    setStatusNotice(null);
  }, [defaultTab, open]);

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      codename: "",
      email: "",
      faction: "PHANTOM",
      password: "",
      confirmPassword: "",
    },
  });

function extractApiError(error: unknown, fallback: string): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as Record<string, unknown> | undefined;
    if (data) {
      if (typeof data.detail === "string") return data.detail;
      const firstVal = Object.values(data)[0];
      if (Array.isArray(firstVal) && typeof firstVal[0] === "string") {
        return firstVal[0];
      }
      if (typeof firstVal === "string") return firstVal;
    }
    if (!error.response) {
      return "Không thể kết nối tới máy chủ Django (localhost:8000).";
    }
  }
  return fallback;
}

  const loginMutation = useMutation({
    mutationFn: async (values: LoginFormValues): Promise<AuthResponse> => {
      const { data } = await api.post<AuthResponse>("/auth/login/", values);
      return data;
    },
    onSuccess: (data) => {
      setSession(data.user, { access: data.access, refresh: data.refresh });
      onOpenChange(false);
      loginForm.reset();
    },
    onError: (error) => {
      setStatusNotice(
        extractApiError(error, "Xác thực thất bại. Vui lòng kiểm tra thông tin.")
      );
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (values: RegisterFormValues): Promise<AuthResponse> => {
      const { data } = await api.post<AuthResponse>("/auth/register/", {
        codename: values.codename,
        email: values.email,
        faction: values.faction,
        password: values.password,
      });
      return data;
    },
    onSuccess: (data) => {
      setSession(data.user, { access: data.access, refresh: data.refresh });
      onOpenChange(false);
      registerForm.reset();
    },
    onError: (error) => {
      setStatusNotice(
        extractApiError(error, "Không thể khởi tạo hồ sơ đặc vụ. Thử lại sau.")
      );
    },
  });

  const selectedFaction = registerForm.watch("faction");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#00e5ff]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>TACTICAL AUTH // CLEARANCE GATE</span>
          </div>
          <DialogTitle className="mt-1">
            {activeTab === "login"
              ? "Xác Thực Đặc Vụ"
              : "Khởi Tạo Hồ Sơ Chiến Đấu"}
          </DialogTitle>
          <DialogDescription>
            Đồng bộ dữ liệu Wiki, Loadout & Devlog qua hệ thống JWT.
          </DialogDescription>
        </DialogHeader>

        {statusNotice && (
          <div className="mt-3 flex items-center gap-2 border border-[#ff2a54]/50 bg-[#ff2a54]/10 px-3 py-2 font-mono text-xs text-[#ff2a54] clip-chamfer-sm">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{statusNotice}</span>
          </div>
        )}

        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "login" | "register")}
          className="mt-4"
        >
          <TabsList>
            <TabsTrigger value="login">Đăng Nhập</TabsTrigger>
            <TabsTrigger value="register">Đăng Ký</TabsTrigger>
          </TabsList>

          {/* LOGIN FORM */}
          <TabsContent value="login">
            <form
              onSubmit={loginForm.handleSubmit((v) => loginMutation.mutate(v))}
              className="space-y-4"
            >
              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9fb0c7]">
                  Mật danh / Email
                </label>
                <TacticalInput
                  placeholder="ACE_GHOST hoặc operator@phantom.gg"
                  hasError={Boolean(loginForm.formState.errors.identifier)}
                  {...loginForm.register("identifier")}
                />
                {loginForm.formState.errors.identifier && (
                  <p className="mt-1 font-mono text-[11px] text-[#ff2a54]">
                    {loginForm.formState.errors.identifier.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9fb0c7]">
                  Mã khóa truy cập
                </label>
                <div className="relative">
                  <TacticalInput
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    hasError={Boolean(loginForm.formState.errors.password)}
                    className="pr-10"
                    {...loginForm.register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label="Hiện/ẩn mật khẩu"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7c8ea6] hover:text-[#00e5ff] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {loginForm.formState.errors.password && (
                  <p className="mt-1 font-mono text-[11px] text-[#ff2a54]">
                    {loginForm.formState.errors.password.message}
                  </p>
                )}
              </div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9fb0c7]">
                Mất mã khóa? Khôi phục quyền truy cập {"->"}
              </label>

              <TacticalButton
                type="submit"
                className="w-full"
                disabled={loginMutation.isPending}
              >
                <Crosshair className="h-4 w-4" />
                {loginMutation.isPending
                  ? "ĐANG XÁC THỰC..."
                  : "KÍCH HOẠT PHIÊN ĐĂNG NHẬP"}
              </TacticalButton>
            </form>
          </TabsContent>

          {/* REGISTER FORM */}
          <TabsContent value="register">
            <form
              onSubmit={registerForm.handleSubmit((v) =>
                registerMutation.mutate(v)
              )}
              className="space-y-3.5"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-[#9fb0c7]">
                    Mật danh (Codename)
                  </label>
                  <TacticalInput
                    placeholder="ACE_VIPER"
                    hasError={Boolean(registerForm.formState.errors.codename)}
                    {...registerForm.register("codename")}
                  />
                  {registerForm.formState.errors.codename && (
                    <p className="mt-1 font-mono text-[11px] text-[#ff2a54]">
                      {registerForm.formState.errors.codename.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-[#9fb0c7]">
                    Email liên lạc
                  </label>
                  <TacticalInput
                    type="email"
                    placeholder="viper@phantom.gg"
                    hasError={Boolean(registerForm.formState.errors.email)}
                    {...registerForm.register("email")}
                  />
                  {registerForm.formState.errors.email && (
                    <p className="mt-1 font-mono text-[11px] text-[#ff2a54]">
                      {registerForm.formState.errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#9fb0c7]">
                  Phe chiến đấu (Faction)
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => registerForm.setValue("faction", "PHANTOM")}
                    className={`border px-3 py-2 text-left transition-all clip-chamfer-sm cursor-pointer ${
                      selectedFaction === "PHANTOM"
                        ? "border-[#00e5ff] bg-[#00e5ff]/15 text-[#00e5ff]"
                        : "border-[#1e2a3a] bg-[#07090d] text-[#7c8ea6] hover:border-[#00e5ff]/40"
                    }`}
                  >
                    <div className="font-display text-xs font-bold uppercase">
                      PHANTOM SQUAD
                    </div>
                    <div className="font-mono text-[10px] opacity-75">
                      STEALTH // RECON
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => registerForm.setValue("faction", "VANGUARD")}
                    className={`border px-3 py-2 text-left transition-all clip-chamfer-sm cursor-pointer ${
                      selectedFaction === "VANGUARD"
                        ? "border-[#ff4d00] bg-[#ff4d00]/15 text-[#ff4d00]"
                        : "border-[#1e2a3a] bg-[#07090d] text-[#7c8ea6] hover:border-[#ff4d00]/40"
                    }`}
                  >
                    <div className="font-display text-xs font-bold uppercase">
                      VANGUARD CORPS
                    </div>
                    <div className="font-mono text-[10px] opacity-75">
                      ASSAULT // HEAVY
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-[#9fb0c7]">
                    Mật khẩu
                  </label>
                  <TacticalInput
                    type="password"
                    placeholder="Tối thiểu 8 ký tự"
                    hasError={Boolean(registerForm.formState.errors.password)}
                    {...registerForm.register("password")}
                  />
                  {registerForm.formState.errors.password && (
                    <p className="mt-1 font-mono text-[11px] text-[#ff2a54]">
                      {registerForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-[#9fb0c7]">
                    Xác nhận mật khẩu
                  </label>
                  <TacticalInput
                    type="password"
                    placeholder="Nhập lại mật khẩu"
                    hasError={Boolean(
                      registerForm.formState.errors.confirmPassword
                    )}
                    {...registerForm.register("confirmPassword")}
                  />
                  {registerForm.formState.errors.confirmPassword && (
                    <p className="mt-1 font-mono text-[11px] text-[#ff2a54]">
                      {registerForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>

              <TacticalButton
                type="submit"
                variant="amber"
                className="w-full"
                disabled={registerMutation.isPending}
              >
                {registerMutation.isPending
                  ? "ĐANG KHỞI TẠO HỒ SƠ..."
                  : "HOÀN TẤT ĐĂNG KÝ ĐẶC VỤ"}
              </TacticalButton>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
