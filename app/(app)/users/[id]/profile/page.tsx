"use client";

import { useParams } from "next/navigation";
import { ProfileView } from "./profile-view";

export default function UserProfilePage() {
    const params = useParams<{ id: string }>();
    return <ProfileView userId={params.id} />;
}