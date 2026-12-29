"use client";

import { useEffect, useState } from "react";

export type Role = "Admin" | "Employee";

export function useRole() {
    const [role, setRole] = useState<Role | null>(null);

    useEffect(() => {
        const match = document.cookie
            .split("; ")
            .find((row) => row.startsWith("user-role="))
            ?.split("=")[1];

        if (match) {
            setRole(match as Role);
        }
    }, []);

    return role;
}