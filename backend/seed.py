"""Idempotent demo seed for JJT78: fills each collection only when it is empty.
Run: cd /app/backend && python seed.py"""

import asyncio
from datetime import date, timedelta

from lib.db import db, ensure_indexes
from lib.dates import today_iso
from models.content import Competition, Event, News, Photo, Schedule, Teacher

U = "https://images.unsplash.com/"
Q = "?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80"
IMG = {
    "kneel": f"{U}photo-1788550524007-f52e0bacd630{Q}",
    "jjb_comp": f"{U}photo-1564415315949-7a0c4c73aab4{Q}",
    "belt": f"{U}photo-1656653121475-e33829581294{Q}",
    "guard": f"{U}photo-1676220672943-5100a727ba36{Q}",
    "nogi": f"{U}photo-1780476870650-5f5ef733c78e{Q}",
    "dojo_bw": f"{U}photo-1616447285364-f1461103ee36{Q}",
    "open_mat": f"{U}photo-1585537884613-1a9bcd024983{Q}",
    "stance": f"{U}photo-1656653424873-8491cd7bf5f8{Q}",
    "stance2": f"{U}photo-1656653399674-446838d45998{Q}",
    "stance3": f"{U}photo-1656653121931-fb0c1a239c09{Q}",
    "portrait": f"{U}photo-1598518619776-eae3f8a34eac{Q}",
    "flying": f"{U}photo-1514050566906-8d077bae7046{Q}",
    "belt2": "https://images.pexels.com/photos/38718035/pexels-photo-38718035.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "jjb_top": "https://images.pexels.com/photos/15545735/pexels-photo-15545735.jpeg?auto=compress&cs=tinysrgb&w=1200",
}


def rel(days: int) -> str:
    return (date.fromisoformat(today_iso("Europe/Paris")) + timedelta(days=days)).isoformat()


NEWS = [
    News(title="Résultats du Tournoi Régional", category="Compétition", date=rel(-6), image=IMG["jjb_comp"],
         summary="Belle moisson pour nos judokas : 3 médailles d'or et 2 d'argent au tournoi régional d'Île-de-France.",
         content="Nos jeunes judokas ont brillé ce week-end. Bravo à tous les combattants et merci aux parents pour leur soutien au bord des tatamis."),
    News(title="Stage JJB avec notre équipe", category="Stage", date=rel(-14), image=IMG["guard"],
         summary="Une matinée intense consacrée aux passages de garde et aux transitions, ouverte à tous les niveaux.",
         content="Plus de 30 pratiquants réunis au dojo pour travailler les fondamentaux du Jiu-Jitsu Brésilien dans une ambiance conviviale."),
    News(title="Retour sur le passage de grades", category="Club", date=rel(-21), image=IMG["belt"],
         summary="Félicitations aux 24 enfants et adolescents qui ont obtenu leur nouvelle ceinture ce trimestre.",
         content="Le passage de grades est un moment fort de la saison. Chacun a pu montrer ses progrès devant les professeurs et les familles."),
    News(title="Le JJT78 au Tournoi de Trappes", category="Événement", date=rel(-35), image=IMG["nogi"],
         summary="Le club a accueilli plus de 200 combattants venus de tout le département des Yvelines.",
         content="Une organisation réussie grâce aux bénévoles du club. Rendez-vous l'année prochaine pour une nouvelle édition !"),
    News(title="Reprise des cours baby judo", category="Club", date=rel(-48), image=IMG["dojo_bw"],
         summary="Les cours d'éveil judo pour les 4-5 ans reprennent le samedi matin. Places limitées.",
         content="Motricité, jeux d'opposition et respect des règles : le baby judo est la meilleure porte d'entrée vers les arts martiaux."),
    News(title="Open mat JJB du vendredi", category="JJB", date=rel(-60), image=IMG["open_mat"],
         summary="Chaque vendredi soir, l'open mat permet de randonner librement avec les membres du club.",
         content="Un créneau libre pour réviser, échanger et rouler dans la bonne humeur. Ouvert à tous les adhérents JJB."),
]

S = Schedule
SCHEDULES = [
    S(discipline="judo", day="Lundi", start="17:30", end="18:30", level="Enfants 6-9 ans"),
    S(discipline="judo", day="Lundi", start="18:30", end="19:30", level="Ados 10-14 ans"),
    S(discipline="jjb", day="Lundi", start="19:30", end="21:00", level="Adultes — Gi"),
    S(discipline="judo", day="Mardi", start="19:00", end="20:30", level="Adultes Loisir & Compétition"),
    S(discipline="jjb", day="Mardi", start="20:30", end="22:00", level="Adultes — No-Gi"),
    S(discipline="judo", day="Mercredi", start="14:00", end="15:00", level="Enfants 6-9 ans"),
    S(discipline="judo", day="Mercredi", start="15:00", end="16:30", level="Ados 10-14 ans"),
    S(discipline="jjb", day="Mercredi", start="18:00", end="19:00", level="JJB Kids 8-13 ans"),
    S(discipline="jjb", day="Jeudi", start="19:30", end="21:00", level="Adultes — Gi tous niveaux"),
    S(discipline="judo", day="Vendredi", start="18:00", end="19:30", level="Compétiteurs"),
    S(discipline="jjb", day="Vendredi", start="19:30", end="21:00", level="Open mat"),
    S(discipline="judo", day="Samedi", start="10:00", end="10:45", level="Baby judo 4-5 ans"),
    S(discipline="judo", day="Samedi", start="11:00", end="12:00", level="Enfants 6-9 ans"),
    S(discipline="jjb", day="Samedi", start="12:00", end="13:30", level="Adultes — Gi & No-Gi"),
]

EVENTS = [
    Event(title="Stage JJB avec Alexandre Silva", date=rel(12), location="Dojo de Trappes", kind="Stage",
          description="Stage technique ceinture noire 3e degré : garde araignée, renversements et finalisations."),
    Event(title="Passage de grades Judo", date=rel(26), location="Trappes", kind="Grades",
          description="Passage de ceintures pour les enfants et adolescents. Tenue impeccable exigée."),
    Event(title="Tournoi de Trappes", date=rel(40), location="Complexe sportif de Trappes", kind="Tournoi",
          description="Tournoi interclubs judo et JJB, catégories poussins à vétérans. Inscriptions auprès des professeurs."),
    Event(title="Stage vacances enfants", date=rel(58), location="Trappes", kind="Stage",
          description="Trois matinées de judo, jeux d'opposition et découverte du JJB pour les 6-12 ans."),
    Event(title="Gala de fin de saison", date=rel(75), location="Trappes", kind="Événement",
          description="Démonstrations, remise des récompenses et pot de l'amitié avec toutes les familles du club."),
]

COMPETITIONS = [
    Competition(name="Championnat d'Île-de-France", date=rel(-10), location="Paris — Institut du Judo", gold=2, silver=1, bronze=1,
                podiums=["Inès B. — Or -52 kg", "Yanis K. — Or -66 kg", "Sarah M. — Argent -57 kg", "Moussa D. — Bronze -81 kg"]),
    Competition(name="Open de Paris JJB", date=rel(-24), location="Paris — Halle Carpentier", gold=1, silver=2, bronze=2,
                podiums=["Karim L. — Or ceinture bleue", "Léa T. — Argent ceinture blanche", "Hugo R. — Argent masters"]),
    Competition(name="Coupe de Trappes", date=rel(-40), location="Trappes", gold=3, silver=2, bronze=4,
                podiums=["Équipe benjamins — 1re place", "Adam S. — Or minimes", "Nora F. — Or cadettes"]),
    Competition(name="Tournoi des Yvelines", date=rel(-70), location="Versailles", gold=1, silver=1, bronze=1,
                podiums=["Rayan A. — Or -60 kg", "Chloé V. — Argent -48 kg", "Ilyes M. — Bronze -73 kg"]),
]

TEACHERS = [
    Teacher(name="Samuel Thomas", discipline="Judo", grade="5e Dan — Professeur DEJEPS", photo=IMG["stance"], order=1,
            bio="Fondateur du club, il enseigne le judo à Trappes depuis plus de 20 ans."),
    Teacher(name="Coach Sarah", discipline="JJB", grade="Ceinture noire IBJJF", photo=IMG["belt2"], order=2,
            bio="Compétitrice internationale, elle anime les cours adultes Gi et No-Gi."),
    Teacher(name="Coach Julien", discipline="Judo / JJB", grade="3e Dan Judo — Ceinture marron JJB", photo=IMG["stance2"], order=3,
            bio="Spécialiste du travail au sol, il fait le lien entre les deux disciplines."),
    Teacher(name="Coach Marine", discipline="Judo", grade="2e Dan — CQP", photo=IMG["stance3"], order=4,
            bio="Responsable des cours baby judo et enfants, pédagogue et bienveillante."),
]

GALLERY = [
    Photo(url=IMG["kneel"], caption="Salut au tatami", category="judo"),
    Photo(url=IMG["jjb_comp"], caption="Finale JJB", category="jjb"),
    Photo(url=IMG["belt"], caption="Nouvelle ceinture", category="judo"),
    Photo(url=IMG["guard"], caption="Travail de garde", category="jjb"),
    Photo(url=IMG["nogi"], caption="Tournoi de Trappes", category="evenements"),
    Photo(url=IMG["dojo_bw"], caption="Cours enfants", category="judo"),
    Photo(url=IMG["open_mat"], caption="Open mat du vendredi", category="jjb"),
    Photo(url=IMG["jjb_top"], caption="Randori au sol", category="jjb"),
    Photo(url=IMG["flying"], caption="Stage d'été", category="evenements"),
]

SEEDS = {"news": NEWS, "schedules": SCHEDULES, "events": EVENTS, "competitions": COMPETITIONS,
         "teachers": TEACHERS, "gallery": GALLERY}


async def main():
    await ensure_indexes()
    for coll, items in SEEDS.items():
        if await db[coll].count_documents({}) == 0:
            await db[coll].insert_many([i.model_dump() for i in items])
            print(f"seeded {coll}: {len(items)}")
        else:
            print(f"skip {coll} (not empty)")


if __name__ == "__main__":
    asyncio.run(main())
