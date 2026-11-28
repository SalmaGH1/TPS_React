import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import rootReducer from './reducers';
import loggerMiddleware from './middleware/loggerMiddleware';

// Seule la session (auth) est conservée au rechargement de la page
const loadAuth = () => {
  try {
    const raw = localStorage.getItem('fifa_auth');
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
};
const auth = loadAuth();

// thunk en premier : le logger ne voit que des actions simples
const store = createStore(rootReducer, auth ? { auth } : undefined, applyMiddleware(thunk, loggerMiddleware));

store.subscribe(() => {
  try {
    localStorage.setItem('fifa_auth', JSON.stringify(store.getState().auth));
  } catch {
    /* stockage indisponible */
  }
});

export default store;
