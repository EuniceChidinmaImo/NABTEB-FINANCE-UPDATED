import axios from 'axios';
import storeInit from "../redux/stores"
import { removeUser } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router';

const httpRequest = async (url, method = 'get', body = null, type="application/json", others) => {
    const token = storeInit.store.getState()?.auth?.user?.token;
    try {
        const response = await axios({
            url,
            method,
            data: body,
            headers: {
                "Content-Type": type,
                Accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                Authorization: `Bearer ${token}`,
              },
            ...others,
        });
        // console.log(response)
        // const contentType = response.headers.get('Content-Type');
        // if (contentType && contentType.includes('application/vnd')) {
        //     return response.blob(); // Return blob for Excel files
        // }
        return response?.data;
    } catch (error) {
        console.log(error)
        if(error.response?.status === 401){
            storeInit.store.dispatch(removeUser());
        }else{
            return error.response?.data;
        }
    }
};

export default httpRequest;