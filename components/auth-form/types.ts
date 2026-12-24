export type AuthFieldName = "email" | "password";

export interface AuthFieldConfig {
    name: AuthFieldName;
    labelKey: string;
    type: "email" | "password" | "text";
    autoComplete?: string;
    withPasswordToggle?: boolean;
}