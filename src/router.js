import { createBrowserRouter } from 'react-router-dom';
import ProtectedLayout from './components/ProtectedLayout';
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Logout from './pages/auth/Logout';
import LeagueList from './pages/leagues/LeagueList';
import LeagueDetail from './pages/leagues/LeagueDetail';
import LeagueForm from './pages/leagues/LeagueForm';
import ClubList from './pages/clubs/ClubList';
import ClubDetail from './pages/clubs/ClubDetail';
import ClubForm from './pages/clubs/ClubForm';
import PlayerList from './pages/players/PlayerList';
import PlayerDetail from './pages/players/PlayerDetail';
import PlayerForm from './pages/players/PlayerForm';
import MatchList from './pages/matches/MatchList';
import MatchDetail from './pages/matches/MatchDetail';
import MatchForm from './pages/matches/MatchForm';
import Missing from './components/Missing';

// Routeur exporté pour que le middleware puisse rediriger (router.navigate)
const router = createBrowserRouter([
  // Sans barre de navigation
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/logout', element: <Logout /> },
  // Avec barre de navigation (protégées)
  {
    element: <ProtectedLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/leagues', element: <LeagueList /> },
      { path: '/leagues/:id', element: <LeagueDetail /> },
      { path: '/addLeague', element: <LeagueForm /> },
      { path: '/leagues/:id/edit', element: <LeagueForm /> },
      { path: '/clubs', element: <ClubList /> },
      { path: '/clubs/:id', element: <ClubDetail /> },
      { path: '/addclub', element: <ClubForm /> },
      { path: '/clubs/:id/edit', element: <ClubForm /> },
      { path: '/players', element: <PlayerList /> },
      { path: '/players/:id', element: <PlayerDetail /> },
      { path: '/addplayer', element: <PlayerForm /> },
      { path: '/players/:id/edit', element: <PlayerForm /> },
      { path: '/matchs', element: <MatchList /> },
      { path: '/matchs/:id', element: <MatchDetail /> },
      { path: '/addMatch', element: <MatchForm /> },
      { path: '/matchs/:id/edit', element: <MatchForm /> },
      { path: '*', element: <Missing what="page" backTo="/" backLabel="Retour à l’accueil" /> },
    ],
  },
]);

export default router;
