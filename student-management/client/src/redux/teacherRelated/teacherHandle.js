import axios from 'axios';
import {
    getRequest,
    getSuccess,
    getFailed,
    getError,
    postDone,
    doneSuccess
} from './teacherSlice';

const BASE_URL = import.meta.env.VITE_BASE_URL;

// GET ALL TEACHERS
export const getAllTeachers = (id) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${BASE_URL}/Teachers/${id}`);

        if (result.data.message) {
            dispatch(getFailed(result.data.message));
        } else {
            dispatch(getSuccess(result.data));
        }

    } catch (error) {
        dispatch(getError(error.message));
    }
};

// GET TEACHER DETAILS
export const getTeacherDetails = (id) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${BASE_URL}/Teacher/${id}`);
        dispatch(doneSuccess(result.data));
    } catch (error) {
        dispatch(getError(error.message));
    }
};

// UPDATE TEACHER SUBJECT
export const updateTeachSubject = (teacherId, teachSubject) => async (dispatch) => {
    dispatch(getRequest());

    try {
        await axios.put(
            `${BASE_URL}/TeacherSubject`,
            { teacherId, teachSubject },
            { headers: { 'Content-Type': 'application/json' } }
        );

        dispatch(postDone());
    } catch (error) {
        dispatch(getError(error.message));
    }
};
