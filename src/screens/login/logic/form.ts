import { useGetUserMutation } from "@/service";
import { useEffect, useState } from "react";
import { z } from "zod";

export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, { message: "Phone number is required" })
    .regex(/^09\d{9}$/, { message: "Phone number is invalid" }),
});

const useLoginForm = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [validation, setValidation] = useState<{
    phoneNumber: {
      isInvalid: boolean;
      type?: "required" | "invalid";
      message?: string;
    };
  }>({
    phoneNumber: { isInvalid: false },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isSubmitting) return;
    const result = loginSchema.safeParse({
      phoneNumber: phoneNumber,
    });
    setValidation({
      phoneNumber: {
        isInvalid: !result.success,
        type: result.success
          ? undefined
          : (result.error?.issues[0].code as "required" | "invalid"),
        message: result.success ? undefined : result.error?.issues[0].message,
      },
    });
  }, [isSubmitting, phoneNumber]);

  const submitHandler =
    (func: (data: z.infer<typeof loginSchema>) => void) =>
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsSubmitting(true);
      const result = loginSchema.safeParse({ phoneNumber: phoneNumber });
      if (!result.success) return;

      func(result.data);
    };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
  };

  return {
    phoneNumber: {
      value: phoneNumber,
      errorMessage: validation.phoneNumber.message,
      isInvalid: validation.phoneNumber.isInvalid,
    },
    submitHandler,
    onChange,
  };
};

export default useLoginForm;
