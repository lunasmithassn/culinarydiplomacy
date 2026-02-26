export interface Recipe {
  id: string;
  title: string;
  country: string;
  flag: string;
  embassy: string;
  image: string;
  description: string;
  story: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  temperature: 'Hot' | 'Warm' | 'Cold';
  ingredients: string[];
  steps: string[];
  isPremium: boolean;
}

export interface Embassy {
  id: string;
  name: string;
  country: string;
  flag: string;
  color: string;
  image: string;
  description: string;
}

export const embassies: Embassy[] = [
  {
    id: 'italy',
    name: 'Embassy of Italy',
    country: 'Italy',
    flag: '🇮🇹',
    color: '#008C45',
    image: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=800',
    description: 'Experience the authentic taste of Italy'
  },
  {
    id: 'colombia',
    name: 'Embassy of Colombia',
    country: 'Colombia',
    flag: '🇨🇴',
    color: '#FCD116',
    image: 'https://images.unsplash.com/photo-1453831362806-0d49e5c3a8b4?w=800',
    description: 'Discover Colombian culinary traditions'
  },
  {
    id: 'france',
    name: 'Embassy of France',
    country: 'France',
    flag: '🇫🇷',
    color: '#0055A4',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    description: 'Savor the elegance of French cuisine'
  },
  {
    id: 'china',
    name: 'Embassy of China',
    country: 'China',
    flag: '🇨🇳',
    color: '#DE2910',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800',
    description: 'Explore the depth of Chinese flavors'
  },
  {
    id: 'canada',
    name: 'Embassy of Canada',
    country: 'Canada',
    flag: '🇨🇦',
    color: '#FF0000',
    image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=800',
    description: 'Taste Canadian hospitality'
  },
  {
    id: 'mexico',
    name: 'Embassy of Mexico',
    country: 'Mexico',
    flag: '🇲🇽',
    color: '#006341',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800',
    description: 'Experience vibrant Mexican flavors'
  }
];

export const recipes: Recipe[] = [
  {
    id: '1',
    title: 'Classic Spaghetti Carbonara',
    country: 'Italy',
    flag: '🇮🇹',
    embassy: 'Embassy of Italy',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
    description: 'Creamy Roman pasta with eggs, pecorino, and guanciale',
    story: 'This beloved Roman dish was popularized after WWII when American soldiers in Italy combined their bacon rations with local pasta. The heat from the pasta cooks the eggs into a silky sauce without scrambling.',
    prepTime: '15 min',
    cookTime: '20 min',
    servings: 4,
    difficulty: 'Medium',
    temperature: 'Hot',
    ingredients: [
      '400g spaghetti',
      '200g guanciale or pancetta',
      '4 large egg yolks',
      '100g pecorino Romano, grated',
      'Freshly ground black pepper',
      'Salt for pasta water'
    ],
    steps: [
      'Bring a large pot of salted water to boil and cook spaghetti until al dente.',
      'Cut guanciale into small strips and cook in a large pan over medium heat until crispy.',
      'In a bowl, whisk egg yolks with pecorino and plenty of black pepper.',
      'Reserve 1 cup pasta water, then drain pasta.',
      'Add hot pasta to the pan with guanciale (off heat).',
      'Quickly add egg mixture, tossing vigorously. Add pasta water as needed for silky sauce.',
      'Serve immediately with extra pecorino and pepper.'
    ],
    isPremium: false
  },
  {
    id: '2',
    title: 'Bandeja Paisa',
    country: 'Colombia',
    flag: '🇨🇴',
    embassy: 'Embassy of Colombia',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800',
    description: 'Hearty platter with beans, rice, pork, and arepas',
    story: 'Named after the Paisa region of Antioquia, this dish represents Colombian hospitality. Traditionally served on a wooden platter, it was originally a farmer\'s breakfast but became a beloved national dish.',
    prepTime: '30 min',
    cookTime: '45 min',
    servings: 4,
    difficulty: 'Hard',
    temperature: 'Hot',
    ingredients: [
      '2 cups white rice',
      '2 cups red beans, cooked',
      '500g chicharrón (fried pork belly)',
      '4 arepas (Corn cakes)',
      '200g chorizo',
      '4 fried eggs',
      'Avocado slices',
      'Plantain chips',
      'Salsa rosada (pink sauce)'
    ],
    steps: [
      'Cook rice according to package directions and keep warm.',
      'Reheat cooked beans with seasonings.',
      'Fry chicharrón until golden and crispy.',
      'Grill or fry chorizo until cooked through.',
      'Fry eggs sunny-side up.',
      'Warm arepas on a griddle.',
      'Arrange all components on a large platter: rice and beans in center, proteins around, arepas on side.',
      'Garnish with avocado, plantains, and salsa rosada.'
    ],
    isPremium: true
  },
  {
    id: '3',
    title: 'Coq au Vin',
    country: 'France',
    flag: '🇫🇷',
    embassy: 'Embassy of France',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800',
    description: 'Classic Burgundy chicken braised in red wine',
    story: 'This legendary dish dates back to Julius Caesar\'s conquest of Gaul. Originally made with rooster, it became a peasant dish that was elevated to royal status. Julia Child brought Coq au Vin to America through her television shows.',
    prepTime: '25 min',
    cookTime: '2 hours',
    servings: 6,
    difficulty: 'Hard',
    temperature: 'Hot',
    ingredients: [
      '1.5kg chicken pieces',
      '750ml red Burgundy wine',
      '200g lardons or thick-cut bacon',
      '12 pearl onions',
      '250g mushrooms',
      '4 garlic cloves',
      'Fresh thyme, bay leaves',
      '3 tbsp tomato paste',
      '3 tbsp flour',
      '500ml chicken stock',
      'Salt and pepper'
    ],
    steps: [
      'Marinate chicken in wine with thyme and garlic overnight in refrigerator.',
      'Remove chicken, pat dry, and season. Reserve marinade.',
      'Brown lardons in Dutch oven, remove and set aside.',
      'Brown chicken pieces in the fat, set aside.',
      'Sauté onions and mushrooms until golden.',
      'Add tomato paste and flour, stir 2 minutes.',
      'Add reserved marinade and stock, bring to simmer.',
      'Return chicken and lardons to pot.',
      'Cover and braise in 325°F oven for 1.5 hours until tender.',
      'Garnish with parsley and serve with crusty bread.'
    ],
    isPremium: true
  },
  {
    id: '4',
    title: 'Kung Pao Chicken',
    country: 'China',
    flag: '🇨🇳',
    embassy: 'Embassy of China',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800',
    description: 'Spicy Sichuan stir-fry with peanuts and dried chilies',
    story: 'Named after Qing Dynasty official Ding Baozhen, this dish was originally called "Gong Bao" in his honor. The classic version uses Sichuan peppercorns for the signature "numbing heat" that defines Sichuan cuisine.',
    prepTime: '20 min',
    cookTime: '15 min',
    servings: 4,
    difficulty: 'Medium',
    temperature: 'Hot',
    ingredients: [
      '500g chicken breast, cubed',
      '2 tbsp soy sauce',
      '1 tbsp rice wine',
      '2 tbsp cornstarch',
      '8 dried red chilies',
      '1 tsp Sichuan peppercorns',
      '3 tbsp vegetable oil',
      '100g roasted peanuts',
      '3 green onions, chopped',
      '2 garlic cloves, sliced',
      '1 tbsp sugar',
      '1 tbsp dark soy sauce'
    ],
    steps: [
      'Marinate chicken with soy sauce, rice wine, and cornstarch for 15 minutes.',
      'Mix sugar and dark soy sauce for sauce.',
      'Heat oil in wok over high heat until smoking.',
      'Add chilies and Sichuan peppercorns, stir-fry 30 seconds until fragrant.',
      'Add chicken, stir-fry until golden, about 3 minutes.',
      'Add garlic and peanuts, stir-fry 1 minute.',
      'Pour in sauce mixture, toss to coat.',
      'Add green onions, serve immediately over rice.'
    ],
    isPremium: false
  },
  {
    id: '5',
    title: 'Poutine',
    country: 'Canada',
    flag: '🇨🇦',
    embassy: 'Embassy of Canada',
    image: 'https://images.unsplash.com/photo-1586805608485-add336722f68?w=800',
    description: 'Quebec\'s famous fries with cheese curds and gravy',
    story: 'Created in rural Quebec in the 1950s, poutine became Quebec\'s unofficial national dish. The name comes from Quebec French for "mess." Despite controversy over its Canadian identity, poutine is now served from coast to coast.',
    prepTime: '10 min',
    cookTime: '20 min',
    servings: 4,
    difficulty: 'Easy',
    temperature: 'Hot',
    ingredients: [
      '1kg frozen French fries',
      '300g cheese curds (or fresh mozzarella)',
      '2 cups chicken gravy',
      'Salt to taste',
      'Fresh parsley, chopped'
    ],
    steps: [
      'Bake or fry frozen fries according to package until golden and crispy.',
      'While fries cook, heat gravy in a saucepan until simmering.',
      'Spread hot fries on a large platter or individual plates.',
      'Top immediately with cheese curds (don\'t mix!).',
      'Pour hot gravy over the fries and cheese.',
      'The heat will slightly melt the cheese curds.',
      'Serve immediately while still sizzling.',
      'Garnish with parsley if desired.'
    ],
    isPremium: false
  },
  {
    id: '6',
    title: 'Tacos al Pastor',
    country: 'Mexico',
    flag: '🇲🇽',
    embassy: 'Embassy of Mexico',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800',
    description: 'Marinated pork tacos with pineapple and cilantro',
    story: 'Inspired by Lebanese shawarma brought to Mexico in the early 1900s, al Pastor combines Middle Eastern technique with Mexican flavors. The vertical spit (trompo) creates the signature caramelized outer layer.',
    prepTime: '30 min',
    cookTime: '25 min',
    servings: 6,
    difficulty: 'Medium',
    temperature: 'Hot',
    ingredients: [
      '1kg pork shoulder, thinly sliced',
      '4 dried guajillo chilies',
      '2 chipotle peppers in adobo',
      '1/4 cup pineapple juice',
      '4 garlic cloves',
      '1 tsp cumin',
      '1 tsp oregano',
      '1/2 cup white vinegar',
      'Corn tortillas',
      'Fresh pineapple chunks',
      'White onion, diced',
      'Fresh cilantro, chopped',
      'Lime wedges',
      'Salsa verde'
    ],
    steps: [
      'Toast dried chilies in dry pan until fragrant, then rehydrate in hot water.',
      'Blend chilies with chipotle, pineapple juice, garlic, cumin, oregano, and vinegar.',
      'Marinate pork slices in the mixture for at least 4 hours or overnight.',
      'Cook pork in batches in a hot cast iron pan until caramelized.',
      'Grill pineapple slices until charred.',
      'Warm tortillas on a dry griddle.',
      'Assemble tacos: meat, grilled pineapple, onion, and cilantro.',
      'Serve with lime wedges and salsa verde.'
    ],
    isPremium: false
  },
  {
    id: '7',
    title: 'Osso Buco alla Milanese',
    country: 'Italy',
    flag: '🇮🇹',
    embassy: 'Embassy of Italy',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800',
    description: 'Braised veal shanks with gremolata and risotto',
    story: 'This iconic Milanese dish translates to "bone hole" referring to the marrow cavity. The dish was immortalized in the film "The Wedding Feast" and remains a symbol of Italian-American fine dining.',
    prepTime: '20 min',
    cookTime: '2.5 hours',
    servings: 4,
    difficulty: 'Hard',
    temperature: 'Hot',
    ingredients: [
      '4 (osso buco), about 1.5 inches thick',
      '1/2 cup flour',
      '4 tbsp butter',
      '1 onion, finely diced',
      '2 carrots, finely diced',
      '2 celery stalks, finely diced',
      '4 garlic cloves',
      '1 cup dry white wine',
      '2 cups chicken broth',
      '400g canned San Marzano tomatoes',
      'Fresh thyme and bay leaf',
      'Gremolata: parsley, lemon zest, garlic'
    ],
    steps: [
      'Season veal with salt and pepper, coat in flour, shake off excess.',
      'Brown veal in butter in Dutch oven, set aside.',
      'Sauté onion, carrots, celery until soft, about 10 minutes.',
      'Add garlic, cook 1 minute.',
      'Pour in wine, reduce by half.',
      'Add broth, tomatoes, thyme, and bay leaf.',
      'Return veal to pot, cover.',
      'Braise in 325°F oven for 2 hours until fork-tender.',
      'Make gremolata: mix parsley, lemon zest, and minced garlic.',
      'Serve osso buco over risotto, topped with gremolata.'
    ],
    isPremium: true
  },
  {
    id: '8',
    title: 'Crème Brûlée',
    country: 'France',
    flag: '🇫🇷',
    embassy: 'Embassy of France',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800',
    description: 'Classic French custard with caramelized sugar crust',
    story: 'Despite being considered French, Crème Brûlée may have originated at Trinity College, Cambridge in the 17th century. The French perfected it, and it became a signature of fine dining worldwide.',
    prepTime: '15 min',
    cookTime: '45 min',
    servings: 6,
    difficulty: 'Medium',
    temperature: 'Cold',
    ingredients: [
      '5 egg yolks',
      '1/2 cup sugar, plus more for topping',
      '2 cups heavy cream',
      '1 vanilla bean (or 1 tsp vanilla extract)',
      'Pinch of salt'
    ],
    steps: [
      'Preheat oven to 325°F.',
      'Whisk egg yolks and sugar until pale and thick.',
      'Heat cream with vanilla bean until simmering.',
      'Slowly pour hot cream into yolks, whisking constantly.',
      'Strain through fine mesh and divide into ramekins.',
      'Place ramekins in baking dish, fill with hot water halfway up.',
      'Bake 40-45 minutes until edges set but center jiggles.',
      'Chill for at least 4 hours or overnight.',
      'Sprinkle sugar on top and torch until caramelized.',
      'Serve immediately before sugar softens.'
    ],
    isPremium: false
  },
  {
    id: '9',
    title: 'Maple Glazed Salmon',
    country: 'Canada',
    flag: '🇨🇦',
    embassy: 'Embassy of Canada',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800',
    description: 'Canadian Pacific salmon with maple syrup glaze',
    story: 'Salmon has been a cornerstone of Indigenous Canadian cuisine for millennia. The combination of maple syrup and salmon is a match made in heaven, celebrated during maple syrup season across Quebec and Ontario.',
    prepTime: '10 min',
    cookTime: '15 min',
    servings: 4,
    difficulty: 'Easy',
    temperature: 'Hot',
    ingredients: [
      '4 salmon fillets (6 oz each)',
      '1/4 cup pure maple syrup',
      '2 tbsp soy sauce',
      '1 tbsp Dijon mustard',
      '2 garlic cloves, minced',
      '1 tbsp olive oil',
      'Fresh dill for garnish',
      'Lemon wedges'
    ],
    steps: [
      'Mix maple syrup, soy sauce, mustard, and garlic for glaze.',
      'Pat salmon dry and season with salt and pepper.',
      'Heat oil in oven-safe skillet over medium-high.',
      'Sear salmon skin-side up for 3 minutes.',
      'Flip and brush generously with glaze.',
      'Transfer to 400°F oven for 8-10 minutes.',
      'Brush with remaining glaze and broil 2 minutes for caramelization.',
      'Garnish with dill and serve with lemon.'
    ],
    isPremium: false
  },
  {
    id: '10',
    title: 'Sopa de Mariscos',
    country: 'Colombia',
    flag: '🇨🇴',
    embassy: 'Embassy of Colombia',
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=800',
    description: 'Colombian seafood soup with coconut milk',
    story: 'This coastal specialty from Cartagena and the Caribbean region combines Spanish, African, and indigenous influences. The coconut milk reflects the African influence, while the seafood abundance honors the Caribbean coast.',
    prepTime: '25 min',
    cookTime: '35 min',
    servings: 6,
    difficulty: 'Medium',
    temperature: 'Hot',
    ingredients: [
      '500g mixed seafood (shrimp, fish, mussels)',
      '1 can coconut milk',
      '4 cups fish or seafood stock',
      '1 onion, diced',
      '1 bell pepper, diced',
      '4 garlic cloves',
      '2 tomatoes, diced',
      '1/2 cup white wine',
      'Fresh cilantro',
      'Lime juice',
      'Salt and pepper',
      'Rice for serving'
    ],
    steps: [
      'Sauté onion, pepper, and garlic in olive oil until soft.',
      'Add tomatoes and cook 5 minutes.',
      'Pour in wine and reduce by half.',
      'Add stock and bring to simmer.',
      'Add firm seafood first (fish, mussels), cook 5 minutes.',
      'Add shrimp and cook 3 more minutes.',
      'Stir in coconut milk, heat through.',
      'Season with cilantro, lime juice, salt, and pepper.',
      'Serve over white rice with extra lime.'
    ],
    isPremium: true
  }
];

export const triviaQuestions = [
  {
    id: '1',
    dish: 'Spaghetti Carbonara',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
    options: ['Italy', 'Spain', 'France', 'Greece'],
    correctAnswer: 'Italy'
  },
  {
    id: '2',
    dish: 'Kung Pao Chicken',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400',
    options: ['Japan', 'Korea', 'China', 'Thailand'],
    correctAnswer: 'China'
  },
  {
    id: '3',
    dish: 'Poutine',
    image: 'https://images.unsplash.com/photo-1586805608485-add336722f68?w=400',
    options: ['USA', 'Canada', 'France', 'UK'],
    correctAnswer: 'Canada'
  },
  {
    id: '4',
    dish: 'Coq au Vin',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400',
    options: ['Italy', 'Spain', 'France', 'Germany'],
    correctAnswer: 'France'
  },
  {
    id: '5',
    dish: 'Tacos al Pastor',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400',
    options: ['Spain', 'Mexico', 'Peru', 'Argentina'],
    correctAnswer: 'Mexico'
  },
  {
    id: '6',
    dish: 'Bandeja Paisa',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
    options: ['Chile', 'Brazil', 'Colombia', 'Ecuador'],
    correctAnswer: 'Colombia'
  }
];
