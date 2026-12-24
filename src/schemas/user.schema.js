import { z } from "zod";

export const signupSchema = z.object({
  email: z
    .email("올바른 이메일 형식이 아닙니다.")
    .max(100)
    .trim()
    .toLowerCase(),
  password: z
    .string()
    .min(8, "비밀번호는 8자 이상이어야 합니다.")
    .max(72, "비밀번호는 72자 이하여야 합니다."),
});

export const checkEmailSchema = signupSchema.pick({ email: true });

export const loginSchema = z.object({
  email: z
    .email("올바른 이메일 형식이 아닙니다.")
    .max(100)
    .trim()
    .toLowerCase(),
  password: z.string().min(1, "비밀번호를 입력해 주세요"),
});
