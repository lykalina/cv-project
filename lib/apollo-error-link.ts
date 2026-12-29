import { onError } from "@apollo/client/link/error";

export const errorLink = onError(({ error }) => {
    if (typeof window === "undefined") return;

    const graphQLErrors =
        "graphQLErrors" in error && Array.isArray(error.graphQLErrors)
            ? error.graphQLErrors
            : [];

    const isUnauthenticated = graphQLErrors.some(
        (err) =>
            err.extensions?.code === "UNAUTHENTICATED" ||
            err.message.includes("Unauthorized")
    );

    if (isUnauthenticated) {
        document.cookie = "access-token=; path=/; max-age=0";
        document.cookie = "refresh-token=; path=/; max-age=0";
        window.location.href = "/login";
    }
});