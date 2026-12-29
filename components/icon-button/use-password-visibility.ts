"use client";

import { useState } from "react";

export function usePasswordVisibility() {
    const [showPassword, setShowPassword] = useState(false);

    function togglePassword() {
        setShowPassword((v) => !v);
    }

    return { showPassword, togglePassword };
}