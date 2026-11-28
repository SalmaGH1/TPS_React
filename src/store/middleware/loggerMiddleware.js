import router from '../../router';
import {
  LOGIN_SUCCESS, LOGIN_FAILURE, REGISTER_SUCCESS, REGISTER_FAILURE, LOGOUT, CLEAR_AUTH_ERROR,
  FETCH_LEAGUES_REQUEST, FETCH_LEAGUES_SUCCESS, FETCH_LEAGUES_FAILURE,
} from '../actionTypes';

// Actions autorisées sans être connecté
const PUBLIC_ACTIONS = [
  LOGIN_SUCCESS, LOGIN_FAILURE, REGISTER_SUCCESS, REGISTER_FAILURE, LOGOUT, CLEAR_AUTH_ERROR,
  FETCH_LEAGUES_REQUEST, FETCH_LEAGUES_SUCCESS, FETCH_LEAGUES_FAILURE,
];

// 1) vérifie que l'utilisateur est connecté, sinon redirige vers /login
// 2) journalise l'action, l'état précédent et l'état suivant
const loggerMiddleware = (store) => (next) => (action) => {
  const { auth } = store.getState();

  if (!PUBLIC_ACTIONS.includes(action.type) && !auth.isAuthenticated) {
    console.warn(`[logger] "${action.type}" bloquée : utilisateur non connecté → /login`);
    router.navigate('/login', { replace: true });
    return undefined;
  }

  console.groupCollapsed(`%caction ${action.type}`, 'color:#1f6b4a;font-weight:600');
  console.log('%cétat précédent', 'color:#888', store.getState());
  console.log('%caction', 'color:#c9971c', action);
  const result = next(action);
  console.log('%cétat suivant', 'color:#1f6b4a', store.getState());
  console.groupEnd();
  return result;
};

export default loggerMiddleware;
