import { CreateSupportingDocumentDto } from "../app/core/openapi";
import { baseApi } from "./base.api";

export const incidentApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
      createIndigent: builder.mutation<any, any>({
        query: (input) => ({
          url: '/indigent/create',
          method: 'POST',
          body: input
        })
      }),

      createOccupant: builder.mutation<any, any>({
        query: (input) => ({
          url: '/house-hold-occupant/create',
          method: 'POST',
          body: input
        })
      }),

      createDocument: builder.mutation<any,CreateSupportingDocumentDto[]>({
        query: (input) => ({
          url: '/supporting-document/create-documents',
          method: 'POST',
          body: input
        })
      }),

    }),
    
    
  });
  
  export const {
    useCreateIndigentMutation,
    useCreateOccupantMutation,
    useCreateDocumentMutation
  } = incidentApi;