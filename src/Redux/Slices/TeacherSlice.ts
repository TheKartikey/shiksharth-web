


import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAutoRefresh } from './BaseQuiry';



export const TeacherSlice = createApi({
  reducerPath: 'TeacherAPI',
  baseQuery: baseQueryWithAutoRefresh,
  tagTypes: ['Teacher'],

  endpoints: (builder ) => ({
    CheckAuth: builder.mutation({
      query: () => ({
        url: '/manager/authenticate',
        method: 'GET',
      }),
    }),
    Login: builder.mutation({
      query: (data: unknown) => ({
        url: '/teacher/login-teacher',
        method: 'POST',
        body: data,
      }),
    }),
   
    
    FetchTeacherProfile: builder.query({
      query: () => '/manager/profile',
      
      providesTags: ['Teacher'],
    }),
    
    RefreshToken: builder.mutation({
      query: (refreshToken: string) => ({
        url: "/manager/refresh-token",
        method: "POST",
        body: { refreshToken },
      }),
    }),
    
  }),
  
});

export const {
  useCheckAuthMutation,
  useLoginMutation,
  useFetchTeacherProfileQuery,
  useRefreshTokenMutation
} = TeacherSlice;
