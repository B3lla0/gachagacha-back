import { z } from "zod";

const emailSchema = z
  .email("올바른 이메일 형식이 아닙니다.")
  .trim()
  .toLowerCase()
  .max(100, "이메일은 100자 이하여야 합니다.");

const passwordSchema = z
  .string()
  .min(8, "비밀번호는 8자 이상이어야 합니다.")
  .max(72, "비밀번호는 72자 이하여야 합니다.")
  .regex(/[A-Z]/, "비밀번호에 대문자를 포함해야 합니다.")
  .regex(/[a-z]/, "비밀번호에 소문자를 포함해야 합니다.")
  .regex(/[0-9]/, "비밀번호에 숫자를 포함해야 합니다.")
  .regex(/[^A-Za-z0-9]/, "비밀번호에 특수문자를 포함해야 합니다.");

export const signupSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const checkEmailSchema = z.object({
  email: emailSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "비밀번호를 입력해주세요."),
});