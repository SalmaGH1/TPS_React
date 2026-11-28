// Données de départ (annexe du TP, légèrement enrichies)
export const DEFAULT_LEAGUES = [
  { id: 1, name: 'Premier League', country: 'Angleterre', season: '2026-27 English Premier League', year: 2026, statistics: { matchs: 15, clubs: 20 }, status: 'active' },
  { id: 2, name: 'La Liga', country: 'Espagne', season: '2026-27 Spanish LALIGA', year: 2026, statistics: { matchs: 15, clubs: 20 }, status: 'active' },
  { id: 3, name: 'Botola Pro', country: 'Maroc', season: '2026-27 Botola', year: 2026, statistics: { matchs: 15, clubs: 20 }, status: 'active' },
  { id: 4, name: 'Serie A', country: 'Italie', season: '2026-27 Italian Serie a', year: 2026, statistics: { matchs: 15, clubs: 20 }, status: 'suspendu' },
];

export const INITIAL_CLUBS = [
  { id: 1, name: 'Manchester City', abbreviation: 'MCI', country: 'Angleterre', city: 'Manchester', logo: '', leagueId: 1 },
  { id: 2, name: 'Arsenal', abbreviation: 'ARS', country: 'Angleterre', city: 'Londres', logo: '', leagueId: 1 },
  { id: 3, name: 'Real Madrid', abbreviation: 'RMA', country: 'Espagne', city: 'Madrid', logo: '', leagueId: 2 },
  { id: 4, name: 'FC Barcelona', abbreviation: 'FCB', country: 'Espagne', city: 'Barcelone', logo: '', leagueId: 2 },
  { id: 5, name: 'Wydad AC', abbreviation: 'WAC', country: 'Maroc', city: 'Casablanca', logo: '', leagueId: 3 },
  { id: 6, name: 'Raja CA', abbreviation: 'RCA', country: 'Maroc', city: 'Casablanca', logo: '', leagueId: 3 },
  { id: 7, name: 'AC Milan', abbreviation: 'ACM', country: 'Italie', city: 'Milan', logo: '', leagueId: 4 },
];

export const INITIAL_PLAYERS = [
  { id: 1, name: 'Erling Haaland', position: 'Attaquant', clubId: 1, age: 25, number: 9, country: 'Norvège', photo: '' },
  { id: 2, name: 'Phil Foden', position: 'Milieu', clubId: 1, age: 25, number: 47, country: 'Angleterre', photo: '' },
  { id: 3, name: 'Bukayo Saka', position: 'Attaquant', clubId: 2, age: 24, number: 7, country: 'Angleterre', photo: '' },
  { id: 4, name: 'Jude Bellingham', position: 'Milieu', clubId: 3, age: 22, number: 5, country: 'Angleterre', photo: '' },
  { id: 5, name: 'Lamine Yamal', position: 'Attaquant', clubId: 4, age: 18, number: 19, country: 'Espagne', photo: '' },
  { id: 6, name: 'Yahia Attiyat Allah', position: 'Défenseur', clubId: 5, age: 31, number: 3, country: 'Maroc', photo: '' },
  { id: 7, name: 'Rafael Leão', position: 'Attaquant', clubId: 7, age: 26, number: 10, country: 'Portugal', photo: '' },
  { id: 8, name: 'Vinícius Júnior', position: 'Attaquant', clubId: 3, age: 26, number: 7, country: 'Brésil', photo: '' },
  { id: 9, name: 'Robert Lewandowski', position: 'Attaquant', clubId: 4, age: 38, number: 9, country: 'Pologne', photo: '' },
  { id: 10, name: 'Mohsine Moutouali', position: 'Milieu', clubId: 6, age: 29, number: 10, country: 'Maroc', photo: '' },
];

export const INITIAL_MATCHS = [
  { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: '2026-01-10T18:30', stadium: 'Etihad Stadium', homeScore: 2, awayScore: 1, duration: 90, homeScorers: [1, 2], awayScorers: [3], status: 'Terminé' },
  { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: '2026-01-15T21:00', stadium: 'Santiago Bernabéu', homeScore: 2, awayScore: 2, duration: 90, homeScorers: [4, 8], awayScorers: [5, 9], status: 'Terminé' },
  { id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6, date: '2026-11-22T20:00', stadium: 'Complexe Mohammed V', homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [], status: 'À venir' },
  { id: 4, leagueId: 4, homeClubId: 7, awayClubId: 3, date: '2026-11-25T20:45', stadium: 'San Siro', homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [], status: 'À venir' },
  { id: 5, leagueId: 1, homeClubId: 2, awayClubId: 1, date: '2026-11-28T17:30', stadium: 'Emirates Stadium', homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [], status: 'À venir' },
];
