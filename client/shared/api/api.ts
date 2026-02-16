import axios from "axios";

declare global {
  interface Window {
    wpApiSettingsWdk: {
      root: string;
      versionStringWpWdkFramework: string;
      nonce: string;
    };
  }
}

const wpApi =
  (typeof window !== "undefined" && window.wpApiSettingsWdk) || undefined;

const url = window.location.origin;
let baseURL: string;

try {
  // localhost
  if (url.includes("localhost")) {
    baseURL = "http://localhost:8000/wp-json/wp-wdk-plugin/v1/";
  } else {
    if (!wpApi?.root || !window.wpApiSettingsWdk?.versionStringWpWdkFramework) {
      throw new Error(
        "Missing required WordPress API settings (root or versionStringWpWdkFramework)"
      );
    }

    const apiRoot = wpApi.root;
    const apiVersion = window.wpApiSettingsWdk.versionStringWpWdkFramework;
    baseURL = `${apiRoot}${apiVersion}`;
  }
} catch (error) {
  console.error("Error configuring API URL:", error);
  // fallback URL
  baseURL = "http://localhost:8000/wp-json/wp-wdk-plugin/v1/";
}

const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
