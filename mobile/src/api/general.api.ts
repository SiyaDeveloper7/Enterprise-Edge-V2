import { GetSubregionDto, GetProvinceDto } from "../app/core/openapi";
import { baseApi } from "./base.api";

export const generalApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProvinces: builder.query<GetProvinceDto[], void>({
      query: () => ({
        url: '/province/find-many',
        method: 'GET',
      }),
      providesTags: ['General'],
    }),
    getSubregions: builder.query<GetSubregionDto[], string>({
      query: (name) => ({
        url: `/subregion/filter-many`,
        method: 'GET',
        params: { 
          name,
          // isMobile: true
        },
      }),
      providesTags: ['General'],
    }),
  }),
});

export const {
  useGetProvincesQuery,
  useGetSubregionsQuery,
} = generalApi;