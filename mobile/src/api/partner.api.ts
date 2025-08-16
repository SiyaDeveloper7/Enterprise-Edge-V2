import { baseApi } from './base.api';
import { GetPartnerDto } from '../app/core/openapi';

const partnerApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    findPartnersByEserviceType: builder.query<GetPartnerDto[], string>({
      query: (eserviceTypeId: string) => ({
        url: `/partner/find-by-eservice-type/${eserviceTypeId}`,
        method: 'GET',
      }),
      providesTags: ['Partners'],
    }),
  }),
});

export const {
  useFindPartnersByEserviceTypeQuery,
} = partnerApi;
