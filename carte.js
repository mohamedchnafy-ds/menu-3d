// La carte. Pour changer un nom, un prix ou une description, il suffit de modifier ce fichier.
// « id » correspond aux fichiers plats/<id>.webp (image), <id>.json et <id>-0.webp… (3D à l'écran), <id>.glb (Android), <id>.usdz (iPhone).
export const restaurant = { nom: 'La Table' };

export const carte = [
  { id: 'entrees', nom: 'Entrées', plats: [
    { id: 'burrata', nom: 'Burrata, tomates anciennes', prix: 14, nappe: '#f7c5d1', encre: '#4a0f23',
      texte: 'Burrata crémeuse posée sur des tomates de trois couleurs, pesto de basilic et pignons.',
      allergenes: 'lait', taille: 'Assiette de 27 cm', vue: { d: .56, y: .025, a: 38 } },
    { id: 'veloute', nom: 'Velouté de potiron', prix: 10, nappe: '#2446a6', encre: '#fff5e4',
      texte: 'Potiron rôti et crème, croûtons dorés au beurre, graines de courge et ciboulette.',
      allergenes: 'lait, gluten', taille: 'Bol de 20 cm', vue: { d: .46, y: .03, a: 46 } },
  ]},
  { id: 'plats', nom: 'Plats', plats: [
    { id: 'burger', nom: 'Burger de la maison, frites', prix: 18, nappe: '#a3d3ef', encre: '#0d2e49',
      texte: 'Bœuf haché du jour, cheddar fondu, tomate, oignon rouge, salade et pain au sésame.',
      allergenes: 'gluten, lait, œuf, sésame, moutarde', taille: 'Assiette de 29 cm', vue: { d: .62, y: .04, a: 27 } },
    { id: 'pizza', nom: 'Pizza margherita', prix: 13, nappe: '#0c5847', encre: '#fff3dc',
      texte: 'Sauce tomate mijotée, mozzarella, basilic frais et un filet d’huile d’olive.',
      allergenes: 'gluten, lait', taille: 'Pizza de 29 cm, planche de 33 cm', vue: { d: .66, y: .015, a: 48 } },
  ]},
  { id: 'desserts', nom: 'Desserts', plats: [
    { id: 'tartelette', nom: 'Tartelette citron meringuée', prix: 9, nappe: '#c9b6f3', encre: '#2b1958',
      texte: 'Pâte sablée, crème de citron et meringue passée au chalumeau.',
      allergenes: 'gluten, œuf, lait', taille: 'Tartelette de 10 cm', vue: { d: .46, y: .03, a: 30 } },
    { id: 'creme', nom: 'Crème brûlée, framboises', prix: 8, nappe: '#b01442', encre: '#fff0e2',
      texte: 'Crème à la vanille, sucre caramélisé à la commande et framboises fraîches.',
      allergenes: 'lait, œuf', taille: 'Ramequin de 13 cm', vue: { d: .45, y: .025, a: 42 } },
  ]},
];
