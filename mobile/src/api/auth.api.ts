import { AuthCredentialsDto, CreateUserDto, LoginResponseDto } from "../app/core/openapi";
import { baseApi } from "./base.api";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponseDto, AuthCredentialsDto>({
      query: (input) => ({
        url: '/auth/login',
        method: 'POST',
        body: input
      }),
      invalidatesTags: ['Auth'],
    }),
    register: builder.mutation<LoginResponseDto, CreateUserDto>({
      query: (input: CreateUserDto) => ({
        url: '/auth/register-from-mobile',
        method: "POST",
        body: input,
      }),
      invalidatesTags: ['Auth'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation
} = authApi;