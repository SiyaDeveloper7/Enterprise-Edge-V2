import { baseApi } from './base.api';
import { GetEserviceTypeDto } from '../app/core/openapi';

const eServiceTypeApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getEServiceTypes: builder.query<GetEserviceTypeDto[], void>({
            query: (): any => ({
                url: '/eservice-type/find-many',
                method: 'GET',
            }),
            providesTags: ['EServiceTypes'],
            // keepUnusedDataFor: 0
        }),
    }),
})
export const {
    useGetEServiceTypesQuery,
} = eServiceTypeApi
