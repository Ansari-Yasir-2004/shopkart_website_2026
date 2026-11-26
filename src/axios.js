import axios from "axios";
import config from "./config";
import { store } from './ReduxManager/store'
import Swal from "sweetalert2";
import { logoutUser } from "./ReduxManager/action";

// For normal apis
const axiosInstance = axios.create({
	baseURL: config.serverUrl,
	headers: {
		"Access-Control-Allow-Origin": "*",
		"ngrok-skip-browser-warning": true,
	},
});

// For auth apis
const authAxiosInstance = axios.create({
	baseURL: config.serverUrl,
	headers: {
		"Access-Control-Allow-Origin": "*",
		"ngrok-skip-browser-warning": true,
	},
});

authAxiosInstance.interceptors.request.use(
	(config) => {
		const token = store.getState().user.token;

		if (token) {
			config.headers.Authorization = `Bearer ${token}`;
		}

		return config;
	},
	(error) => Promise.reject(error)
);

authAxiosInstance.interceptors.response.use(
	(response) => response,
	(error) => {
		console.log(error.response)
		const status = error?.response?.status;

		if (status === 401 || status === 403) {
			store.dispatch(logoutUser());

			Swal.fire({
				icon: "warning",
				title: "Session Expired",
				text: "Please login again",
			})
			// .then(() => {
			// 	window.location.href = "/login";
			// });
		} else {
			Swal.fire({
				icon: "error",
				title: "Error",
				text:
					error?.response?.data?.message ||
					"Something went wrong",
			});
		}

		return Promise.reject(error);
	}
);

export {
	axiosInstance,
	authAxiosInstance
};