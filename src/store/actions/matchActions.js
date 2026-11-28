import { ADD_MATCH, UPDATE_MATCH } from '../actionTypes';
export const addMatch = (match) => ({ type: ADD_MATCH, payload: match });
export const updateMatch = (match) => ({ type: UPDATE_MATCH, payload: match });
