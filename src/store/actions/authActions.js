import { REGISTER_SUCCESS, REGISTER_FAILURE, LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT, CLEAR_AUTH_ERROR } from '../actionTypes';

// Thunk : vérifie les coordonnées dans la liste des utilisateurs du store
export const login = ({ username, password }) => (dispatch, getState) => {
  const user = getState().auth.users.find((u) => u.username === username && u.password === password);
  if (user) {
    dispatch({ type: LOGIN_SUCCESS, payload: user });
    return true;
  }
  dispatch({ type: LOGIN_FAILURE, payload: 'login ou mot de passe n’est pas valide' });
  return false;
};

// Thunk : enregistre l'utilisateur ; renvoie { ok, message }
export const register = (user) => (dispatch, getState) => {
  const { users } = getState().auth;
  if (users.some((u) => u.username === user.username)) {
    const message = 'Ce nom d’utilisateur existe déjà';
    dispatch({ type: REGISTER_FAILURE, payload: message });
    return { ok: false, message };
  }
  dispatch({ type: REGISTER_SUCCESS, payload: user });
  return { ok: true };
};

export const logout = () => ({ type: LOGOUT });
export const clearAuthError = () => ({ type: CLEAR_AUTH_ERROR });
