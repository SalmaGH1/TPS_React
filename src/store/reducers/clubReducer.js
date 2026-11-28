import { ADD_CLUB, UPDATE_CLUB } from '../actionTypes';
import { INITIAL_CLUBS } from '../../data/initialData';
import { nextId } from '../../lib/utils';

export default function clubReducer(state = { clubs: INITIAL_CLUBS }, action) {
  switch (action.type) {
    case ADD_CLUB:
      return { ...state, clubs: [...state.clubs, { ...action.payload, id: nextId(state.clubs) }] };
    case UPDATE_CLUB:
      return { ...state, clubs: state.clubs.map((c) => (c.id === action.payload.id ? { ...c, ...action.payload } : c)) };
    default:
      return state;
  }
}
