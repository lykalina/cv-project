"use client";

import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {useLogin} from "@/components/login-form/use-login";
import {FloatingInput} from "@/components/floating-input/floating-input";
import {router} from "next/client";

export function LoginForm() {
    const { t } = useTranslation();
    const { login, loading, error } = useLogin();
    const [showPassword, setShowPassword] = useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        await login({
            email: form.get("email") as string,
            password_hash: form.get("password") as string,
        });
    }

    return (
        <form onSubmit={onSubmit} className="w-full">
            <FieldGroup className="flex items-center justify-center flex-col gap-0">
                <div className="text-center mb-[40px]">
                    <h1 className="text-[34px] leading-[42px] mb-[25px]">
                        {t("auth.title-login")}
                    </h1>
                    <p className="text-[16px] leading-[24px]">
                        {t("auth.subtitle-login")}
                    </p>
                </div>

                {error && (
                    <Alert variant="destructive">
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                <Field>
                    <FloatingInput
                        id="login-email"
                        name="email"
                        type="email"
                        label={t("auth.email")}
                        required
                        autoComplete="email"
                    />
                </Field>

                <Field className="mt-[20px]">
                    <div className="relative">
                        <FloatingInput
                            id="login-password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            label={t("auth.password")}
                            required
                            autoComplete="current-password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                        >
                            {showPassword ? <EyeOff className="size-4 cursor-pointer" /> : <Eye className="size-4 cursor-pointer" />}
                        </button>
                    </div>
                </Field>

                <Button type="submit" disabled={loading} className="rounded-full w-[220px] h-[48px] bg-(--button) hover:bg-(--button-hover) mt-[60px] cursor-pointer shadow-[0_4px_8px_-4px_rgba(0,0,0,0.25)] mb-[8px]">
                    {loading ? "..." : t("auth.button-login").toUpperCase()}
                </Button>

                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => router.push("/forgot-password")}
                    className="rounded-full w-[220px] h-[48px] cursor-pointer hover:bg-muted text-[#767676]"
                >
                    {t("auth.forget-login").toUpperCase()}
                </Button>
            </FieldGroup>
        </form>
    );
}