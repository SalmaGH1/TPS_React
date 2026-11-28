import { STATUS } from './utils';

export const isDone = (m) => m.status === STATUS.DONE;

// id du club gagnant, 'draw' si nul, null si le match n'est pas terminé
export const winnerId = (m) => {
  if (!isDone(m)) return null;
  const h = m.homeScore ?? 0;
  const a = m.awayScore ?? 0;
  return h > a ? m.homeClubId : a > h ? m.awayClubId : 'draw';
};

export const leagueStats = (leagueId, clubs, matchs) => ({
  matchs: matchs.filter((m) => m.leagueId === leagueId).length,
  clubs: clubs.filter((c) => c.leagueId === leagueId).length,
});

const involves = (m, clubId) => m.homeClubId === clubId || m.awayClubId === clubId;

export const clubStats = (clubId, players, matchs) => {
  const played = matchs.filter((m) => isDone(m) && involves(m, clubId));
  return {
    players: players.filter((p) => p.clubId === clubId).length,
    played: played.length,
    won: played.filter((m) => winnerId(m) === clubId).length,
  };
};

export const playerStats = (player, matchs) => {
  const played = matchs.filter((m) => isDone(m) && involves(m, player.clubId));
  const goals = played.reduce(
    (sum, m) =>
      sum +
      (m.homeScorers || []).filter((id) => id === player.id).length +
      (m.awayScorers || []).filter((id) => id === player.id).length,
    0
  );
  return { played: played.length, goals };
};
