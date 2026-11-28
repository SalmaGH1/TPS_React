import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import router from './router';
import { fetchLeagues } from './store/actions/leagueActions';
import { selectLeagues } from './store/selectors';

export default function App() {
  const dispatch = useDispatch();
  const leagues = useSelector(selectLeagues);

  // Les championnats initiaux sont récupérés depuis l'API (thunk)
  useEffect(() => {
    if (leagues.length === 0) dispatch(fetchLeagues());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <RouterProvider router={router} />;
}
