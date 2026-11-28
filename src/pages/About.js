import PageHeader from '../components/PageHeader';

export default function About() {
  return (
    <>
      <PageHeader title="À propos" />
      <div className="prose">
        <p>
          FIFA Manager est l’outil de gestion de la fédération pour suivre la saison : les championnats, les clubs qui y
          participent, leurs effectifs et le calendrier des matchs.
        </p>
        <p>
          Les administrateurs consultent les championnats, ajoutent et modifient les équipes, gèrent les joueurs de
          chaque club, programment les rencontres puis enregistrent le score, les buteurs et la durée une fois le match
          terminé.
        </p>
        <p>
          L’application est développée avec React 18 et Redux : plusieurs réducteurs combinés, le middleware Redux Thunk
          pour les appels à l’API et un middleware de journalisation fait maison qui protège l’accès aux pages. Toutes
          les données vivent dans le store, côté client.
        </p>
      </div>
    </>
  );
}
