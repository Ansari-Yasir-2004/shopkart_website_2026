import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { authAxiosInstance } from '../axios';
import { setUser } from '../ReduxManager/action';

const GetUsersById = () => {
	const dispatch = useDispatch();
	const user_id = useSelector((state) => state.user.user_id);
	const { pathname } = useLocation()
	// console.log(pathname)

	const getUsersById = async () => {
		try {
			if (!user_id) return;

			const res = await authAxiosInstance.get(`/getUsersById/${user_id}`);
			console.log("user res =>", res);

			if (res?.data?.data) {
				dispatch(setUser(res.data.data));
			}
		} catch (error) {
			console.log("user get error =>", error.response)
		}
	}

	useEffect(() => {
		getUsersById();
		// eslint-disable-next-line
	}, [user_id, pathname])

	return
}

export default GetUsersById;
