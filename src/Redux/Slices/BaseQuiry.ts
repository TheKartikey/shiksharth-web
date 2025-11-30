import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { logout, setAuthData } from './AuthSlice';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_SERVER_APP_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth.token;
    console.log('🔑 Using token:', token);
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseQueryWithAutoRefresh = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  console.log('📢 Request made to:', args.url);
  console.log('📄 Response status:', result?.error?.status || result.status);

  if (result.error?.status === 403) {
    console.log('🔥 Access Token Expired. Attempting refresh...');

    const refreshToken = api.getState().auth.refreshToken;

    if (!refreshToken) {
      console.log('🚫 No refresh token. Logging out...');
      api.dispatch(logout());
      return result;
    }

    const refreshResponse = await baseQuery(
      {
        url: '/manager/refresh-token',
        method: 'POST',
        body: { refreshToken },
      },
      api,
      extraOptions
    );

    console.log('🔄 Refresh response:', refreshResponse);

    if (refreshResponse.data) {
      console.log('✅ Token refreshed successfully');

      // Dispatch new token to Redux store
      api.dispatch(setAuthData({
        token: refreshResponse.data.accessToken,
        refreshToken: refreshResponse.data.refreshToken
      }));

      // ✅ Manually add the new token to the retried request
      const newHeaders = new Headers(extraOptions?.headers || {});
      newHeaders.set('Authorization', `Bearer ${refreshResponse.data.accessToken}`);

      // Retry the original request with the new token
      result = await baseQuery(
        {
          ...args,
          headers: newHeaders
        },
        api,
        extraOptions
      );
    } else {
      console.log('❌ Refresh failed. Logging out...');
      api.dispatch(logout());
    }
  }

  return result;
};
