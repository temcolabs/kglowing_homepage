import { z } from "zod";

export const AMAZON_STATUS_OPTIONS = ["입점 전", "입점 완료", "일부 판매 중"] as const;

export const SERVICE_OPTIONS = ["입점", "운영대행", "광고", "콘텐츠 제작", "컨설팅"] as const;

/** 봇 차단용 허니팟 필드명 — 사용자에게는 보이지 않으며, 값이 채워져 있으면 봇으로 간주 */
export const HONEYPOT_FIELD = "website";

/** 폼 노출 후 이 시간(ms)보다 빨리 제출되면 봇으로 간주 */
export const MIN_SUBMIT_ELAPSED_MS = 3000;

export const contactSchema = z.object({
  brand: z
    .string()
    .trim()
    .min(1, "브랜드(회사명)를 입력해주세요.")
    .max(100, "브랜드명은 100자 이내로 입력해주세요."),
  name: z
    .string()
    .trim()
    .min(1, "성함을 입력해주세요.")
    .max(50, "성함은 50자 이내로 입력해주세요."),
  phone: z
    .string()
    .trim()
    .min(1, "연락처를 입력해주세요.")
    .max(20, "올바른 연락처를 입력해주세요.")
    .regex(/^[\d\-+() ]+$/, "올바른 연락처를 입력해주세요.")
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 8 && digits <= 15;
    }, "올바른 연락처를 입력해주세요."),
  email: z
    .string()
    .trim()
    .min(1, "이메일을 입력해주세요.")
    .max(254, "올바른 이메일 형식을 입력해주세요.")
    .email("올바른 이메일 형식을 입력해주세요."),
  amazonStatus: z.enum(AMAZON_STATUS_OPTIONS, {
    error: "아마존 입점 여부를 선택해주세요.",
  }),
  services: z
    .array(z.enum(SERVICE_OPTIONS, { error: "올바른 서비스를 선택해주세요." }), {
      error: "희망 서비스를 하나 이상 선택해주세요.",
    })
    .min(1, "희망 서비스를 하나 이상 선택해주세요."),
  message: z
    .string()
    .trim()
    .min(1, "문의 내용을 입력해주세요.")
    .max(2000, "문의 내용은 2000자 이내로 입력해주세요."),
  privacyAgreement: z.literal(true, {
    error: "개인정보 수집에 동의해주세요.",
  }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
