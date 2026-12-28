/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "mutation Login($email: String!, $password_hash: String!) {\n  login(auth: {email: $email, password_hash: $password_hash}) {\n    access_token\n    refresh_token\n    user {\n      id\n      email\n      role\n      profile {\n        id\n        first_name\n        last_name\n        full_name\n        avatar\n      }\n    }\n  }\n}\n\nmutation Signup($email: String!, $password_hash: String!) {\n  signup(auth: {email: $email, password_hash: $password_hash}) {\n    access_token\n    refresh_token\n    user {\n      id\n      email\n      role\n      profile {\n        id\n        first_name\n        last_name\n        full_name\n        avatar\n      }\n    }\n  }\n}\n\nmutation ForgotPassword($email: String!) {\n  forgotPassword(auth: {email: $email})\n}": typeof types.LoginDocument,
    "query User($userId: ID!) {\n  user(userId: $userId) {\n    id\n    email\n    role\n    department_name\n    position_name\n    created_at\n    profile {\n      id\n      first_name\n      last_name\n      full_name\n      avatar\n    }\n    department {\n      id\n      name\n    }\n    position {\n      id\n      name\n    }\n  }\n}\n\nquery Departments {\n  departments {\n    id\n    name\n  }\n}\n\nquery Positions {\n  positions {\n    id\n    name\n  }\n}\n\nmutation UpdateProfile($userId: ID!, $first_name: String, $last_name: String) {\n  updateProfile(\n    profile: {userId: $userId, first_name: $first_name, last_name: $last_name}\n  ) {\n    id\n    first_name\n    last_name\n    full_name\n    avatar\n  }\n}\n\nmutation UpdateUser($userId: ID!, $department_id: ID, $position_id: ID) {\n  updateUser(\n    user: {userId: $userId, department_id: $department_id, position_id: $position_id}\n  ) {\n    id\n    department_name\n    position_name\n    department {\n      id\n      name\n    }\n    position {\n      id\n      name\n    }\n  }\n}\n\nmutation UploadAvatar($userId: ID!, $base64: String!) {\n  uploadAvatar(avatar: {userId: $userId, base64: $base64})\n}": typeof types.UserDocument,
};
const documents: Documents = {
    "mutation Login($email: String!, $password_hash: String!) {\n  login(auth: {email: $email, password_hash: $password_hash}) {\n    access_token\n    refresh_token\n    user {\n      id\n      email\n      role\n      profile {\n        id\n        first_name\n        last_name\n        full_name\n        avatar\n      }\n    }\n  }\n}\n\nmutation Signup($email: String!, $password_hash: String!) {\n  signup(auth: {email: $email, password_hash: $password_hash}) {\n    access_token\n    refresh_token\n    user {\n      id\n      email\n      role\n      profile {\n        id\n        first_name\n        last_name\n        full_name\n        avatar\n      }\n    }\n  }\n}\n\nmutation ForgotPassword($email: String!) {\n  forgotPassword(auth: {email: $email})\n}": types.LoginDocument,
    "query User($userId: ID!) {\n  user(userId: $userId) {\n    id\n    email\n    role\n    department_name\n    position_name\n    created_at\n    profile {\n      id\n      first_name\n      last_name\n      full_name\n      avatar\n    }\n    department {\n      id\n      name\n    }\n    position {\n      id\n      name\n    }\n  }\n}\n\nquery Departments {\n  departments {\n    id\n    name\n  }\n}\n\nquery Positions {\n  positions {\n    id\n    name\n  }\n}\n\nmutation UpdateProfile($userId: ID!, $first_name: String, $last_name: String) {\n  updateProfile(\n    profile: {userId: $userId, first_name: $first_name, last_name: $last_name}\n  ) {\n    id\n    first_name\n    last_name\n    full_name\n    avatar\n  }\n}\n\nmutation UpdateUser($userId: ID!, $department_id: ID, $position_id: ID) {\n  updateUser(\n    user: {userId: $userId, department_id: $department_id, position_id: $position_id}\n  ) {\n    id\n    department_name\n    position_name\n    department {\n      id\n      name\n    }\n    position {\n      id\n      name\n    }\n  }\n}\n\nmutation UploadAvatar($userId: ID!, $base64: String!) {\n  uploadAvatar(avatar: {userId: $userId, base64: $base64})\n}": types.UserDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "mutation Login($email: String!, $password_hash: String!) {\n  login(auth: {email: $email, password_hash: $password_hash}) {\n    access_token\n    refresh_token\n    user {\n      id\n      email\n      role\n      profile {\n        id\n        first_name\n        last_name\n        full_name\n        avatar\n      }\n    }\n  }\n}\n\nmutation Signup($email: String!, $password_hash: String!) {\n  signup(auth: {email: $email, password_hash: $password_hash}) {\n    access_token\n    refresh_token\n    user {\n      id\n      email\n      role\n      profile {\n        id\n        first_name\n        last_name\n        full_name\n        avatar\n      }\n    }\n  }\n}\n\nmutation ForgotPassword($email: String!) {\n  forgotPassword(auth: {email: $email})\n}"): (typeof documents)["mutation Login($email: String!, $password_hash: String!) {\n  login(auth: {email: $email, password_hash: $password_hash}) {\n    access_token\n    refresh_token\n    user {\n      id\n      email\n      role\n      profile {\n        id\n        first_name\n        last_name\n        full_name\n        avatar\n      }\n    }\n  }\n}\n\nmutation Signup($email: String!, $password_hash: String!) {\n  signup(auth: {email: $email, password_hash: $password_hash}) {\n    access_token\n    refresh_token\n    user {\n      id\n      email\n      role\n      profile {\n        id\n        first_name\n        last_name\n        full_name\n        avatar\n      }\n    }\n  }\n}\n\nmutation ForgotPassword($email: String!) {\n  forgotPassword(auth: {email: $email})\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "query User($userId: ID!) {\n  user(userId: $userId) {\n    id\n    email\n    role\n    department_name\n    position_name\n    created_at\n    profile {\n      id\n      first_name\n      last_name\n      full_name\n      avatar\n    }\n    department {\n      id\n      name\n    }\n    position {\n      id\n      name\n    }\n  }\n}\n\nquery Departments {\n  departments {\n    id\n    name\n  }\n}\n\nquery Positions {\n  positions {\n    id\n    name\n  }\n}\n\nmutation UpdateProfile($userId: ID!, $first_name: String, $last_name: String) {\n  updateProfile(\n    profile: {userId: $userId, first_name: $first_name, last_name: $last_name}\n  ) {\n    id\n    first_name\n    last_name\n    full_name\n    avatar\n  }\n}\n\nmutation UpdateUser($userId: ID!, $department_id: ID, $position_id: ID) {\n  updateUser(\n    user: {userId: $userId, department_id: $department_id, position_id: $position_id}\n  ) {\n    id\n    department_name\n    position_name\n    department {\n      id\n      name\n    }\n    position {\n      id\n      name\n    }\n  }\n}\n\nmutation UploadAvatar($userId: ID!, $base64: String!) {\n  uploadAvatar(avatar: {userId: $userId, base64: $base64})\n}"): (typeof documents)["query User($userId: ID!) {\n  user(userId: $userId) {\n    id\n    email\n    role\n    department_name\n    position_name\n    created_at\n    profile {\n      id\n      first_name\n      last_name\n      full_name\n      avatar\n    }\n    department {\n      id\n      name\n    }\n    position {\n      id\n      name\n    }\n  }\n}\n\nquery Departments {\n  departments {\n    id\n    name\n  }\n}\n\nquery Positions {\n  positions {\n    id\n    name\n  }\n}\n\nmutation UpdateProfile($userId: ID!, $first_name: String, $last_name: String) {\n  updateProfile(\n    profile: {userId: $userId, first_name: $first_name, last_name: $last_name}\n  ) {\n    id\n    first_name\n    last_name\n    full_name\n    avatar\n  }\n}\n\nmutation UpdateUser($userId: ID!, $department_id: ID, $position_id: ID) {\n  updateUser(\n    user: {userId: $userId, department_id: $department_id, position_id: $position_id}\n  ) {\n    id\n    department_name\n    position_name\n    department {\n      id\n      name\n    }\n    position {\n      id\n      name\n    }\n  }\n}\n\nmutation UploadAvatar($userId: ID!, $base64: String!) {\n  uploadAvatar(avatar: {userId: $userId, base64: $base64})\n}"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;