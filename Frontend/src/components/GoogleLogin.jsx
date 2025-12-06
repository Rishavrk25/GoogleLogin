import React from "react";
import { useGoogleLogin } from "@react-oauth/google";
import { googleAuth } from "../../api.js";
import { useNavigate } from "react-router-dom";

const GoogleLogin = () => {
  const navigate = useNavigate();

  const responseGoogle = async (authResult) => {
    try {
      if (authResult["code"]) {
        const result = await googleAuth(authResult["code"]);
        const { token, user } = result.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Error while requesting google code", err);
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: responseGoogle,
    onError: responseGoogle,
    flow: "auth-code",
  });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Google Login</h1>
      <button
        onClick={googleLogin}
        style={{ padding: "10px 20px", fontSize: "16px" }}
      >
        Login with Google
      </button>
    </div>
  );
};
export default GoogleLogin;
