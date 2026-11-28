import {
  FETCH_LEAGUES_REQUEST, FETCH_LEAGUES_SUCCESS, FETCH_LEAGUES_FAILURE, ADD_LEAGUE, UPDATE_LEAGUE,
} from '../actionTypes';
import { DEFAULT_LEAGUES } from '../../data/initialData';

export const API_URL = 'https://worldcup26.ir/get/soccer/leagues';

const text = (v) => (typeof v === 'string' ? v : v && typeof v === 'object' ? v.name || v.title || '' : '');

// Restructure la réponse de l'API (forme tolérante) vers le format du store
export const mapApiLeagues = (json) => {
  const raw = Array.isArray(json) ? json : (json && (json.data || json.leagues || json.results || json.response)) || [];
  const list = Array.isArray(raw) ? raw : Object.values(raw);
  return list
    .map((l) => {
      const season = text(l.season) || text(l.season_name);
      const yearMatch = String(l.year || season).match(/\d{4}/);
      return {
        name: text(l.name) || text(l.league_name) || text(l.title) || text(l.league),
        country: text(l.country) || text(l.country_name) || text(l.nation) || '—',
        season: season || 'Saison 2026-27',
        year: yearMatch ? Number(yearMatch[0]) : 2026,
        status: 'active',
      };
    })
    .filter((l) => l.name);
};

// Garde les 4 championnats de l'annexe (les clubs/matchs y font référence) et ajoute ceux de l'API
const mergeLeagues = (apiLeagues) => {
  const known = new Set(DEFAULT_LEAGUES.map((l) => l.name.toLowerCase()));
  const extra = apiLeagues.filter((l) => !known.has(l.name.toLowerCase())).slice(0, 8);
  return [...DEFAULT_LEAGUES, ...extra.map((l, i) => ({ ...l, id: DEFAULT_LEAGUES.length + i + 1 }))];
};

// Thunk asynchrone
export const fetchLeagues = () => async (dispatch) => {
  dispatch({ type: FETCH_LEAGUES_REQUEST });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(API_URL, { signal: controller.signal });
    if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
    const json = await res.json();
    dispatch({ type: FETCH_LEAGUES_SUCCESS, payload: mergeLeagues(mapApiLeagues(json)) });
  } catch (err) {
    dispatch({ type: FETCH_LEAGUES_FAILURE, payload: err.message });
  } finally {
    clearTimeout(timer);
  }
};

export const addLeague = (league) => ({ type: ADD_LEAGUE, payload: league });
export const updateLeague = (league) => ({ type: UPDATE_LEAGUE, payload: league });
