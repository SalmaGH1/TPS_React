import { ADD_MATCH, UPDATE_MATCH } from '../actionTypes';
import { INITIAL_MATCHS } from '../../data/initialData';
import { nextId } from '../../lib/utils';

export default function matchReducer(state = { matchs: INITIAL_MATCHS }, action) {
  switch (action.type) {
    case ADD_MATCH:
      return { ...state, matchs: [...state.matchs, { ...action.payload, id: nextId(state.matchs) }] };
    case UPDATE_MATCH:
      return { ...state, matchs: state.matchs.map((m) => (m.id === action.payload.id ? { ...m, ...action.payload } : m)) };
    default:
      return state;
  }
}
