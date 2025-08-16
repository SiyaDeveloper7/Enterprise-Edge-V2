import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../redux/store";
import { BASE_URL } from "../environments/environments";

export const baseApi = createApi({
  tagTypes: ['Auth', 'EServices', 'EServiceTypes', 'Incidents', 'General','Statements', 'Partners', 'PurchaseEServices'],
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const token: string | null = (getState() as RootState).authReducer?.accessToken;
      if (token) headers.set('Authorization', `Bearer ${token}`);
      return headers;
    }
  }),
  endpoints: () => ({}),
});
