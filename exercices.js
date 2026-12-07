const BIBLIO = {
  "Pecs": [
    { nom: "Développé couché", conseil: "Allongé sur le banc, omoplates serrées. Descends la barre au milieu de la poitrine, puis pousse sans décoller les fesses." },
    { nom: "Développé incliné haltères", conseil: "Banc incliné à environ 30 degrés. Descends les haltères à hauteur de la poitrine haute, coudes légèrement fermés." },
    { nom: "Développé décliné", conseil: "Banc décliné, barre ou haltères. Cible le bas des pecs, descends de façon contrôlée." },
    { nom: "Écarté haltères", conseil: "Bras légèrement fléchis, ouvre en arc de cercle jusqu'à sentir l'étirement, puis referme sans claquer les haltères." },
    { nom: "Écarté à la poulie", conseil: "Poulies hautes, pas en avant. Rapproche les mains devant toi en serrant les pecs." },
    { nom: "Pompes", conseil: "Corps gainé en ligne droite, mains sous les épaules. Descends la poitrine près du sol, puis pousse." },
    { nom: "Dips pecs", conseil: "Buste penché vers l'avant, coudes légèrement écartés. Descends jusqu'à sentir l'étirement des pecs." },
    { nom: "Pull-over haltère", conseil: "Allongé, un haltère à deux mains. Descends-le derrière la tête bras tendus, puis ramène-le au-dessus de la poitrine." },
    { nom: "Pec deck", conseil: "Dos collé au dossier, avant-bras sur les coussins. Rapproche les bras en contractant les pecs." }
  ],
  "Dos": [
    { nom: "Tractions", conseil: "Prise un peu plus large que les épaules. Tire le menton au-dessus de la barre en serrant les omoplates." },
    { nom: "Tirage vertical", conseil: "Poitrine sortie, tire la barre vers le haut de la poitrine. Contrôle la remontée." },
    { nom: "Rowing barre", conseil: "Buste penché à environ 45 degrés, dos plat. Tire la barre vers le bas du ventre." },
    { nom: "Rowing haltère unilatéral", conseil: "Un genou et une main sur le banc. Tire l'haltère vers la hanche, coude près du corps." },
    { nom: "Tirage horizontal", conseil: "Assis, dos droit. Tire la poignée vers le ventre en serrant les omoplates." },
    { nom: "Soulevé de terre", conseil: "Barre près des jambes, dos plat. Pousse avec les jambes, puis redresse le buste sans cambrer à l'excès." },
    { nom: "Tirage bras tendus", conseil: "À la poulie haute, bras presque tendus. Descends la barre vers les cuisses en contractant le dos." },
    { nom: "Rowing T-bar", conseil: "Buste penché, dos plat. Tire la charge vers la poitrine en gardant les coudes près du corps." }
  ],
  "Trapèzes": [
    { nom: "Shrugs haltères", conseil: "Bras le long du corps. Hausse les épaules vers les oreilles, marque une pause, puis redescends lentement." },
    { nom: "Shrugs barre", conseil: "Barre devant les cuisses. Hausse les épaules sans plier les bras ni faire de rotation." },
    { nom: "Tirage menton", conseil: "Barre près du corps, monte les coudes plus haut que les mains jusqu'à la poitrine haute." },
    { nom: "Face pull", conseil: "Poulie à hauteur du visage. Tire la corde vers le front en écartant les coudes." }
  ],
  "Deltoïdes": [
    { nom: "Développé militaire", conseil: "Debout ou assis, abdos serrés. Pousse la barre au-dessus de la tête sans cambrer le dos." },
    { nom: "Développé haltères assis", conseil: "Dos calé contre le dossier. Pousse les haltères vers le haut, sans les claquer en haut." },
    { nom: "Élévations latérales", conseil: "Bras légèrement fléchis, lève les haltères sur les côtés jusqu'à hauteur d'épaule, sans élan." },
    { nom: "Élévations frontales", conseil: "Lève les haltères devant toi jusqu'à hauteur d'épaule, de manière contrôlée." },
    { nom: "Oiseau", conseil: "Buste penché, dos plat. Ouvre les bras sur les côtés pour travailler l'arrière des épaules." },
    { nom: "Arnold press", conseil: "Pars paumes vers toi, puis tourne les poignets en poussant les haltères au-dessus de la tête." }
  ],
  "Biceps": [
    { nom: "Curl barre", conseil: "Coudes collés au corps. Monte la barre en contractant les biceps, sans balancer le buste." },
    { nom: "Curl haltères", conseil: "Alterne ou monte les deux bras, en tournant la paume vers le haut pendant la montée." },
    { nom: "Curl marteau", conseil: "Paumes face à face, sans tourner les poignets. Travaille aussi l'avant-bras." },
    { nom: "Curl pupitre", conseil: "Bras posés sur le pupitre, descends complètement sans verrouiller le coude." },
    { nom: "Curl concentré", conseil: "Assis, coude contre l'intérieur de la cuisse. Monte l'haltère lentement en contractant fort." },
    { nom: "Curl poulie basse", conseil: "Tension constante grâce au câble. Monte les mains vers les épaules, coudes fixes." }
  ],
  "Triceps": [
    { nom: "Extension poulie haute", conseil: "Coudes collés au corps. Pousse la barre vers le bas jusqu'à tendre les bras, puis remonte lentement." },
    { nom: "Barre au front", conseil: "Allongé, descends la barre vers le front en ne bougeant que les avant-bras, puis tends les bras." },
    { nom: "Dips banc", conseil: "Mains sur le banc derrière toi. Descends en fléchissant les coudes vers l'arrière, puis pousse." },
    { nom: "Dips triceps", conseil: "Buste droit, coudes près du corps. Descends à 90 degrés, puis pousse sans verrouiller brutalement." },
    { nom: "Extension haltère nuque", conseil: "Haltère à deux mains derrière la tête. Tends les bras vers le haut, coudes serrés." },
    { nom: "Kickback", conseil: "Buste penché, coude fixe le long du corps. Tends l'avant-bras vers l'arrière." },
    { nom: "Pompes diamant", conseil: "Mains rapprochées sous la poitrine. Descends en gardant les coudes près du corps." }
  ],
  "Avant-bras": [
    { nom: "Curl poignet", conseil: "Avant-bras posés sur les cuisses, paumes vers le haut. Fléchis uniquement les poignets." },
    { nom: "Curl inversé", conseil: "Prise en pronation. Monte la barre en gardant les poignets fermes." },
    { nom: "Marche du fermier", conseil: "Porte une charge lourde dans chaque main, dos droit, et marche en serrant bien la prise." },
    { nom: "Extension poignet", conseil: "Paumes vers le bas, avant-bras posés. Relève les poignets avec une charge légère." }
  ],
  "Abdos": [
    { nom: "Crunch", conseil: "Dos au sol, jambes fléchies. Enroule le haut du buste sans tirer sur la nuque." },
    { nom: "Relevé de jambes", conseil: "Suspendu ou allongé, monte les jambes sans balancer, en contrôlant la descente." },
    { nom: "Planche", conseil: "Sur les avant-bras, corps aligné de la tête aux talons. Serre abdos et fessiers, respire." },
    { nom: "Crunch poulie", conseil: "À genoux devant la poulie haute. Enroule le buste vers le bas en contractant les abdos." },
    { nom: "Russian twist", conseil: "Assis, buste légèrement incliné. Tourne le buste de chaque côté, de façon contrôlée." },
    { nom: "Gainage latéral", conseil: "Sur un avant-bras, corps aligné sur le côté. Tiens la position sans que les hanches ne s'affaissent." },
    { nom: "Mountain climbers", conseil: "En position de pompe, ramène les genoux vers la poitrine en alternant, dos plat." },
    { nom: "Roue abdominale", conseil: "À genoux, roule vers l'avant en gardant le dos plat, puis reviens en serrant les abdos." }
  ],
  "Lombaires": [
    { nom: "Hyperextensions", conseil: "Sur le banc à lombaires, remonte le buste jusqu'à l'alignement, sans cambrer à l'excès." },
    { nom: "Good morning", conseil: "Barre légère sur les épaules, dos plat. Penche le buste vers l'avant en reculant les hanches." },
    { nom: "Superman", conseil: "Allongé sur le ventre, lève bras et jambes en même temps, tiens une seconde, puis relâche." },
    { nom: "Soulevé de terre", conseil: "Barre près des jambes, dos plat. Pousse avec les jambes puis redresse le buste." }
  ],
  "Fessiers": [
    { nom: "Hip thrust", conseil: "Haut du dos sur le banc, barre sur les hanches. Pousse les hanches vers le haut en serrant fort les fessiers." },
    { nom: "Squat", conseil: "Pieds largeur d'épaules, dos droit. Descends en reculant les hanches, puis pousse dans les talons." },
    { nom: "Fentes", conseil: "Grand pas en avant, genou arrière proche du sol. Pousse sur la jambe avant pour revenir." },
    { nom: "Soulevé de terre roumain", conseil: "Jambes presque tendues, dos plat. Recule les hanches, descends la barre le long des jambes." },
    { nom: "Abduction poulie", conseil: "Sangle à la cheville, écarte la jambe sur le côté sans balancer le buste." },
    { nom: "Pont fessier", conseil: "Allongé, pieds au sol. Monte le bassin en serrant les fessiers, tiens une seconde." },
    { nom: "Kickback poulie", conseil: "Sangle à la cheville. Envoie la jambe vers l'arrière en contractant le fessier." }
  ],
  "Ischio-jambiers": [
    { nom: "Leg curl allongé", conseil: "Allongé sur la machine, ramène les talons vers les fessiers, puis redescends lentement." },
    { nom: "Leg curl assis", conseil: "Assis, cale bien les cuisses. Tire les talons vers l'arrière sans à-coup." },
    { nom: "Soulevé de terre roumain", conseil: "Jambes presque tendues, dos plat. Recule les hanches et ressens l'étirement derrière les cuisses." },
    { nom: "Good morning", conseil: "Barre légère, dos plat. Penche le buste en reculant les hanches, genoux légèrement fléchis." },
    { nom: "Soulevé de terre jambes tendues", conseil: "Jambes tendues sans verrouiller, descends la barre près des jambes en gardant le dos plat." },
    { nom: "Nordic curl", conseil: "À genoux, pieds bloqués. Descends le buste vers l'avant le plus lentement possible." }
  ],
  "Quadriceps": [
    { nom: "Squat", conseil: "Pieds largeur d'épaules, dos droit. Descends jusqu'aux cuisses parallèles au sol, puis remonte." },
    { nom: "Presse à cuisses", conseil: "Dos bien calé, pieds à largeur d'épaules. Descends jusqu'à environ 90 degrés, sans décoller le bassin." },
    { nom: "Leg extension", conseil: "Assis sur la machine, tends les jambes en contractant les cuisses, puis redescends lentement." },
    { nom: "Fentes", conseil: "Grand pas en avant, buste droit. Descends le genou arrière près du sol, puis remonte." },
    { nom: "Squat bulgare", conseil: "Pied arrière sur un banc. Descends sur la jambe avant en gardant le buste droit." },
    { nom: "Hack squat", conseil: "Dos calé sur la machine. Descends en contrôle et pousse dans les pieds." },
    { nom: "Squat avant", conseil: "Barre sur le devant des épaules, coudes hauts. Descends en gardant le buste très droit." }
  ],
  "Mollets": [
    { nom: "Mollets debout", conseil: "Pointes de pieds sur une marche. Monte sur la pointe, marque une pause, puis descends en étirant." },
    { nom: "Mollets assis", conseil: "Assis sur la machine, genoux fléchis. Monte les talons et redescends lentement." },
    { nom: "Mollets à la presse", conseil: "Pointes de pieds en bas de la plateforme. Pousse sur les orteils, puis reviens en étirant." },
    { nom: "Mollets à une jambe", conseil: "Sur une marche, une jambe à la fois. Monte et descends sur toute l'amplitude." }
  ]
};