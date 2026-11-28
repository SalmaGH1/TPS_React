import { ADD_PLAYER, UPDATE_PLAYER } from '../actionTypes';
import { INITIAL_PLAYERS } from '../../data/initialData';
import { nextId } from '../../lib/utils';

export default function playerReducer(state = { players: INITIAL_PLAYERS }, action) {
  switch (action.type) {
    case ADD_PLAYER:
      return { ...state, players: [...state.players, { ...action.payload, id: nextId(state.players) }] };
    case UPDATE_PLAYER:
      return { ...state, players: state.players.map((p) => (p.id === action.payload.id ? { ...p, ...action.payload } : p)) };
    default:
      return state;
  }
}
