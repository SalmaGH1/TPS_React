import { ADD_CLUB, UPDATE_CLUB } from '../actionTypes';
export const addClub = (club) => ({ type: ADD_CLUB, payload: club });
export const updateClub = (club) => ({ type: UPDATE_CLUB, payload: club });
