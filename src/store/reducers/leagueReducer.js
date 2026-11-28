import {
  FETCH_LEAGUES_REQUEST, FETCH_LEAGUES_SUCCESS, FETCH_LEAGUES_FAILURE, ADD_LEAGUE, UPDATE_LEAGUE,
} from '../actionTypes';
import { DEFAULT_LEAGUES } from '../../data/initialData';
import { nextId } from '../../lib/utils';

const initialState = { leagues: [], loading: false, error: null };

export default function leagueReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_LEAGUES_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_LEAGUES_SUCCESS:
      return { ...state, loading: false, leagues: action.payload };
    case FETCH_LEAGUES_FAILURE:
      // API indisponible : on retombe sur les données de l'annexe
      return { ...state, loading: false, error: action.payload, leagues: DEFAULT_LEAGUES };
    case ADD_LEAGUE:
      return { ...state, leagues: [...state.leagues, { ...action.payload, id: nextId(state.leagues) }] };
    case UPDATE_LEAGUE:
      return {
        ...state,
        leagues: state.leagues.map((l) => (l.id === action.payload.id ? { ...l, ...action.payload } : l)),
      };
    default:
      return state;
  }
}
