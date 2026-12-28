// La carte d'O'Braiisé. Pour changer un nom, un prix ou une description, il suffit de modifier ce fichier.
// « id » correspond aux fichiers plats/<id>.webp (image), <id>.json et <id>-0.webp… (3D à l'écran), <id>.glb (Android), <id>.usdz (iPhone).
// photo: true = vraie photo dans plats/photo-<id>.webp. sans3d: true = pas encore de modèle 3D (il faut une vidéo du plat).
// prix: null = prix non affiché, à remplir. Prix des box : site de commande. Autres prix : Uber Eats, à vérifier. Allergènes : à remplir par le restaurant.
export const restaurant = { nom: 'O’Braiisé' };

const allergenes = 'demandez en caisse';
// Mêmes catégories et même ordre que obraise30.fr. Une catégorie vide ne s'affiche pas : il suffit d'y ajouter un plat.
// groupe: 'Seul' ou 'Menu' = sous-parties du site d'origine (affichées quand il y a les deux).
export const carte = [
  { id: 'nouveau', nom: 'Nouveau', plats: [
    // Plat reconstruit en 3D à partir d'une vraie vidéo. Nom, prix et taille à confirmer.
    { id: 'nouilles', nom: 'Nouilles sautées', prix: null, nappe: '#14524f', encre: '#ffeeb8',
      texte: 'Nouilles sautées à la viande et aux petits légumes.', allergenes, taille: 'Assiette de 22 cm', vue: { d: .56, y: .035, a: 40 } },
  ]},
  { id: 'o-braise', nom: 'O’Braise', plats: [
    { id: 'poulet-entier', nom: 'Poulet entier', prix: null, photo: true, sans3d: true, nappe: '#4a1533', encre: '#ffdfe9',
      texte: 'Poulet entier braisé et doré.', allergenes },
    { id: 'demi-poulet', nom: 'Demi-poulet', prix: null, photo: true, sans3d: true, nappe: '#ffc42e', encre: '#341800',
      texte: 'Un demi-poulet braisé, marqué au gril.', allergenes },
    { id: 'cuisse', nom: 'Cuisse de poulet', prix: null, photo: true, sans3d: true, nappe: '#8fd6d0', encre: '#0b2f31',
      texte: 'Cuisse de poulet braisée, marquée au gril.', allergenes },
    { id: 'pilon', nom: 'Pilon de poulet', prix: null, photo: true, sans3d: true, nappe: '#ffb3b5', encre: '#480914',
      texte: 'Pilon de poulet braisé.', allergenes },
  ]},
  { id: 'plateaux', nom: 'Plateaux', plats: [] },
  { id: 'box-du-peuple', nom: 'Box du peuple', plats: [
    { id: 'box', nom: 'Box double cheese + chicken', prix: 9.9, photo: true, nappe: '#c3151d', encre: '#fff0dc',
      texte: '1 double cheese, 1 burger chicken et des frites cheddar bacon.', allergenes, taille: 'Boîte de 25 cm', vue: { d: .64, y: .03, a: 42 } },
    { id: 'box-sandwich', nom: 'Box sandwich + cheese', prix: 9.9, photo: true, sans3d: true, nappe: '#ffc42e', encre: '#341800',
      texte: '1 sandwich, 1 cheese et des frites cheddar bacon.', allergenes },
    { id: 'box-tacos', nom: 'Box tacos + cheese', prix: 9.9, photo: true, sans3d: true, nappe: '#8fd6d0', encre: '#0b2f31',
      texte: '1 tacos, 1 cheese et des frites.', allergenes },
  ]},
  { id: 'assiette', nom: 'Assiette', plats: [
    { id: 'poulet', nom: 'Riz + Poulet', prix: 9.9, nappe: '#f2641a', encre: '#260c02',
      texte: 'Poulet braisé, marqué au gril, avec son riz et sa sauce.', allergenes, taille: 'Assiette de 28 cm', vue: { d: .6, y: .025, a: 36 } },
  ]},
  { id: 'salade', nom: 'Salade', plats: [] },
  { id: 'riz-crousty', nom: 'Riz crousty', plats: [
    { id: 'crousty', nom: 'Tasty crousty', prix: 13.9, nappe: '#ffc42e', encre: '#341800',
      texte: 'Morceaux de poulet croustillants sur un lit de riz, sauces et oignons frits.', allergenes, taille: 'Bol de 18 cm', vue: { d: .46, y: .055, a: 40 } },
  ]},
  { id: 'chicken', nom: 'Chicken', plats: [] },
  { id: 'bowl', nom: 'Bowl', plats: [] },
  { id: 'tacos', nom: 'Tacos', plats: [
    { id: 'tacos', groupe: 'Seul', nom: 'Tacos taille M', prix: 9.99, nappe: '#8fd6d0', encre: '#0b2f31',
      texte: 'Galette grillée, viande, frites et sauce fromagère.', allergenes, taille: 'Tacos de 15 cm', vue: { d: .54, y: .025, a: 34 } },
    { id: 'tacos-petit', groupe: 'Menu', nom: 'Menu tacos, petit', prix: null, photo: true, sans3d: true, nappe: '#ffc42e', encre: '#341800',
      texte: 'Un tacos grillé avec des frites et une canette.', allergenes },
    { id: 'tacos-moyen', groupe: 'Menu', nom: 'Menu tacos, moyen', prix: null, photo: true, sans3d: true, nappe: '#14524f', encre: '#ffeeb8',
      texte: 'Un tacos grillé avec des frites et une canette.', allergenes },
    { id: 'tacos-grand', groupe: 'Menu', nom: 'Menu tacos, grand', prix: null, photo: true, sans3d: true, nappe: '#f2641a', encre: '#260c02',
      texte: 'Un tacos grillé avec des frites et une canette.', allergenes },
  ]},
  { id: 'smash-burger', nom: 'Smash burger', plats: [] },
  { id: 'sandwich-baguette', nom: 'Sandwich baguette', plats: [] },
  { id: 'sandwich-exception', nom: 'Sandwich exception', plats: [] },
  { id: 'kebab', nom: 'Kebab', plats: [
    { id: 'kebab', groupe: 'Seul', nom: 'Kebab pain spécial', prix: 7.99, nappe: '#3a211a', encre: '#ffe6c8',
      texte: 'Viande de kebab, salade, tomates et oignons dans un pain rond.', allergenes, taille: 'Pain de 15 cm', vue: { d: .53, y: .035, a: 26 } },
  ]},
  { id: 'menu-enfants', nom: 'Menu enfants', plats: [] },
  { id: 'tex-mex', nom: 'Tex mex', plats: [
    { id: 'tenders', nom: 'Tenders', prix: 7.99, nappe: '#ffb3b5', encre: '#480914',
      texte: 'Filets de poulet panés et croustillants, avec leurs sauces.', allergenes, taille: 'Barquette de 21 cm', vue: { d: .52, y: .025, a: 40 } },
    { id: 'frites', nom: 'Frites cheddar bacon', prix: 4.5, nappe: '#7a1023', encre: '#ffe8c6',
      texte: 'Frites dorées, cheddar fondu et éclats de bacon.', allergenes, taille: 'Barquette de 19 cm', vue: { d: .48, y: .03, a: 38 } },
  ]},
  { id: 'dessert', nom: 'Dessert', plats: [
    { id: 'tiramisu', nom: 'Tiramisu', prix: 4.5, nappe: '#e0bd90', encre: '#2c1507',
      texte: 'Crème onctueuse, biscuit au café et cacao.', allergenes, taille: 'Pot de 10 cm', vue: { d: .38, y: .046, a: 24 } },
  ]},
  { id: 'boisson', nom: 'Boisson', plats: [] },
];
