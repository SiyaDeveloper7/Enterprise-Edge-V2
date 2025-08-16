import { AuthCredentialsDto, CreatePurchaseEServiceDto, CreateUserDto, GetPurchaseEServiceDto, LoginResponseDto } from "../app/core/openapi";
import { baseApi } from "./base.api";

export const purchaseEServiceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    makePayment: builder.mutation<GetPurchaseEServiceDto, CreatePurchaseEServiceDto>({
      query: (input: CreatePurchaseEServiceDto) => ({
        url: '/purchase-e-service/create',
        method: "POST",
        body: input,
      }),
      invalidatesTags: ['PurchaseEServices'],
    }),
  }),
});

export const {
useMakePaymentMutation
} = purchaseEServiceApi;