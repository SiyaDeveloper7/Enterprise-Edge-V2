import { CreateIncidentDto, GetIncidentDto } from "../app/core/openapi";
import { baseApi } from "./base.api";

export const incidentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyIncidents: builder.query<GetIncidentDto[], { userId: string }>({
      query: ({ userId }) => ({
        url: '/incident/find-many',
        method: 'GET',
        params: {
          userId,
          getSubregion: true
        }
      }),
      keepUnusedDataFor: 30,
      providesTags: ['Incidents'],
    }),
    getIncidentById: builder.query<GetIncidentDto, { id: string }>({
      query: ({ id }) => ({
        url: '/incident/find-by-id/' + id,
        method: 'GET',
      }),
      keepUnusedDataFor: 30,
      providesTags: ['Incidents'],
    }),
    reportIncident: builder.mutation<GetIncidentDto, CreateIncidentDto>({
      query: (input) => ({
        url: '/incident/create',
        method: 'POST',
        body: input
      }),
      invalidatesTags: ['Incidents'],
    }),
    uploadIncidentPhotos: builder.mutation<any, any>({
      query: (input) => ({
        url: '/upload/upload-incident-images',
        method: 'POST',
        body: input
      }),
      invalidatesTags: ['Incidents'],
    }),
  }),
});

export const {
  useUploadIncidentPhotosMutation,
  useReportIncidentMutation,
  useGetMyIncidentsQuery,
  useGetIncidentByIdQuery
} = incidentApi;