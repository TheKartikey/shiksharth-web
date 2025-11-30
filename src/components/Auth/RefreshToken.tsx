import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout, setAuthData } from "../../Redux/Slices/AuthSlice";
import { useRefreshTokenMutation } from "../../Redux/Slices/TeacherSlice";

const AutoRefreshToken = () => {
  const dispatch = useDispatch();
  const refreshToken = useSelector((state) => state.auth.refreshToken);
  const [refreshTokenRequest, { isLoading, isError }] = useRefreshTokenMutation();

  useEffect(() => {
    const refreshAccessToken = async () => {
      if (!refreshToken) {
        console.log("No refresh token available, logging out...");
        dispatch(logout());
        return;
      }

      try {
        const response = await refreshTokenRequest(refreshToken).unwrap();
        console.log("Token refreshed successfully:", response);

        dispatch(setAuthData(response));
      } catch (error) {
        console.error("Failed to refresh token:", error);
        dispatch(logout()); // Logout if refresh fails
      }
    };

    refreshAccessToken();
  }, []);

  return (
    <div className="absolute top-1 left-1">
      {isLoading ? "Refreshing token..." : ""}
      {isError && <p>Error refreshing token.</p>}
    </div>
  );
};

export default AutoRefreshToken;
