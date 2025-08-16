import { GetBillingTypeDto } from "../app/core/openapi";
import { baseApi } from "./base.api";

export const statementApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getBillingType: builder.query<GetBillingTypeDto[], string>({
            query: (userId: string): any => ({
                url: `/billing-type/find-many?userId=${userId}`,
                method: 'GET',
                // providesTags: ['Statements'],
            }),
         
        }),

    }),
    
    
  });
  
  export const {
    useGetBillingTypeQuery
  } = statementApi;