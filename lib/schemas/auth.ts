import { z } from "zod";

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(3, "Nhập tên đặc vụ hoặc email (tối thiểu 3 ký tự)."),
  password: z
    .string()
    .min(6, "Mật khẩu chiến thuật phải có ít nhất 6 ký tự."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    codename: z
      .string()
      .trim()
      .min(3, "Mật danh tối thiểu 3 ký tự.")
      .max(20, "Mật danh tối đa 20 ký tự.")
      .regex(
        /^[a-zA-Z0-9_-]+$/,
        "Chỉ dùng chữ cái, số, dấu gạch dưới (_) hoặc gạch ngang (-)."
      ),
    email: z.string().trim().email("Địa chỉ email không hợp lệ."),
    faction: z.enum(["PHANTOM", "VANGUARD"]),
    password: z
      .string()
      .min(8, "Mật khẩu phải từ 8 ký tự trở lên.")
      .regex(/[A-Z]/, "Cần ít nhất 1 chữ in hoa.")
      .regex(/[0-9]/, "Cần ít nhất 1 chữ số."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp.",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
