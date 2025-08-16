import { baseApi } from './base.api';
import { GetEserviceDto, GetEserviceTypeDto } from '../app/core/openapi';


const eServiceApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getEServices: builder.query<GetEserviceDto[], void>({
            query: (): any => ({
                url: '/eservice/find-many',
                method: 'GET',
            }),
            providesTags: ['EServices'],
            // keepUnusedDataFor: 0
        }),
        applyForEService: builder.mutation<any, any>({
            query: (input) => ({
                url: '/user/apply/e-service',
                method: 'POST',
                body: input
            })
        }),
        getEServicesByPartnerAndType: builder.query<GetEserviceDto[], { partnerId: string, eserviceTypeId: string }>({
            query: ({ partnerId, eserviceTypeId }) => ({
                url: `/eservice/find-by-partner-and-type/${partnerId}/${eserviceTypeId}`,
                method: 'GET',
            }),
            providesTags: ['EServices'],
        }),
        getEServicesByUser: builder.query<GetEserviceDto[], { userId: string }>({
            query: ({ userId }) => ({
                url: `/eservice/purchased-by-user/${userId}`,
                method: 'GET',
            }),
            providesTags: ['EServices'],
        }),
    }),
})
export const {
    useGetEServicesQuery,
    useApplyForEServiceMutation,
    useGetEServicesByPartnerAndTypeQuery,
    useGetEServicesByUserQuery
} = eServiceApi
