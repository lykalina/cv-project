import { HttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import {
    registerApolloClient,
    ApolloClient,
    InMemoryCache,
} from "@apollo/client-integration-nextjs";
import { cookies } from "next/headers";

const authLink = setContext(async (_, { headers }) => {
    const cookieStore = await cookies();
    const token = cookieStore.get("access-token")?.value;

    return {
        headers: {
            ...headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
    };
});

export const { getClient, query } = registerApolloClient(() => {
    const httpLink = new HttpLink({
        uri: process.env.NEXT_PUBLIC_GRAPHQL_URL ?? "http://localhost:4000/",
        fetchOptions: { cache: "no-store" },
    });

    return new ApolloClient({
        cache: new InMemoryCache(),
        link: authLink.concat(httpLink),
    });
});