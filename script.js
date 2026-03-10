/**
 * Recipe Nest - A Digital Cooking Collection
 * Comprehensive JavaScript Functionality
 */

// =====================================================
// RECIPE DATABASE - 20+ Diverse Recipes
// =====================================================
const recipes = [
    {
        id: 1,
        name: "Classic Margherita Pizza",
        category: "Italian",
        cuisine: "italian",
        description: "A traditional Italian pizza with fresh tomatoes, mozzarella cheese, and basil on a crispy thin crust.",
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800",
        time: 45,
        difficulty: "medium",
        calories: 285,
        servings: 4,
        ingredients: [
            "Pizza dough (500g)",
            "San Marzano tomatoes (400g)",
            "Fresh mozzarella (250g)",
            "Fresh basil leaves",
            "Extra virgin olive oil",
            "Salt to taste",
            "Garlic cloves (2, minced)"
        ],
        instructions: [
            "Preheat your oven to 475°F (245°C) with a pizza stone inside for at least 30 minutes.",
            "Divide the dough into 4 portions and stretch each into a thin round shape.",
            "Crush the tomatoes and spread evenly over the dough, leaving a small border.",
            "Tear the mozzarella into pieces and distribute over the pizza.",
            "Drizzle with olive oil and add minced garlic.",
            "Slide the pizza onto the hot stone and bake for 8-10 minutes until crust is golden.",
            "Remove from oven, top with fresh basil leaves, and serve immediately."
        ],
        tips: [
            "Let the dough come to room temperature before stretching for easier handling.",
            "Use a pizza peel dusted with flour to transfer the pizza to the hot stone.",
            "Don't overload the pizza with toppings - less is more for a authentic Margherita."
        ]
    },
    {
        id: 2,
        name: "Chicken Biryani",
        category: "Indian",
        cuisine: "indian",
        description: "A fragrant and flavorful Indian rice dish made with tender chicken and aromatic spices.",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800",
        time: 90,
        difficulty: "hard",
        calories: 420,
        servings: 6,
        ingredients: [
            "Basmati rice (500g)",
            "Chicken thighs (800g)",
            "Yogurt (200g)",
            "Onions (3 large, sliced)",
            "Ginger-garlic paste (3 tbsp)",
            "Biryani masala (2 tbsp)",
            "Saffron strands",
            "Ghee (4 tbsp)",
            "Whole spices (cardamom, cinnamon, cloves)",
            "Fresh mint and coriander",
            "Fried onions for garnish"
        ],
        instructions: [
            "Marinate chicken in yogurt, ginger-garlic paste, and half the biryani masala for at least 2 hours.",
            "Soak basmati rice for 30 minutes, then parboil until 70% cooked. Drain and set aside.",
            "In a large pot, heat ghee and fry sliced onions until golden brown. Remove half for garnishing.",
            "Add whole spices and cook for 1 minute. Add marinated chicken and cook until chicken is almost done.",
            "Layer the parboiled rice over the chicken. Sprinkle saffron milk and mint-coriander mixture.",
            "Cover tightly with foil and lid. Cook on low heat for 25-30 minutes.",
            "Garnish with fried onions and serve hot with raita."
        ],
        tips: [
            "Use aged basmati rice for the best texture and aroma.",
            "The key to a good biryani is the 'dum' - cooking on low heat with sealed edges.",
            "Add a few drops of rose water or kewra water for authentic fragrance."
        ]
    },
    {
        id: 3,
        name: "Classic Beef Burger",
        category: "American",
        cuisine: "american",
        description: "Juicy beef patty with fresh lettuce, tomato, and special sauce on a toasted brioche bun.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        time: 30,
        difficulty: "easy",
        calories: 550,
        servings: 4,
        ingredients: [
            "Ground beef (500g)",
            "Brioche burger buns (4)",
            "Lettuce leaves",
            "Tomato (1 large, sliced)",
            "Red onion (1, sliced)",
            "Cheddar cheese (4 slices)",
            "Pickles",
            "Mayonnaise",
            "Ketchup",
            "Mustard",
            "Salt and pepper"
        ],
        instructions: [
            "Divide ground beef into 4 portions and form into patties slightly larger than the buns.",
            "Season patties generously with salt and pepper on both sides.",
            "Heat a cast iron skillet or grill to high heat. Cook patties 3-4 minutes per side for medium.",
            "Add cheese in the last minute of cooking and cover to melt.",
            "Toast the burger buns cut-side down in the pan.",
            "Mix mayo, ketchup, and mustard to make special sauce.",
            "Assemble: bottom bun, sauce, lettuce, tomato, patty, onion, pickles, top bun."
        ],
        tips: [
            "Don't press the patties while cooking - this squeezes out the juices.",
            "Let the patties rest for 5 minutes before assembling for juicier burgers.",
            "Mix in some Worcestershire sauce into the beef for extra flavor."
        ]
    },
    {
        id: 4,
        name: "Chicken Stir-Fry",
        category: "Chinese",
        cuisine: "chinese",
        description: "Quick and healthy Asian-inspired dish with tender chicken and colorful vegetables in savory sauce.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",
        time: 25,
        difficulty: "easy",
        calories: 320,
        servings: 4,
        ingredients: [
            "Chicken breast (500g, sliced)",
            "Bell peppers (2, mixed colors)",
            "Broccoli florets (200g)",
            "Carrots (2, julienned)",
            "Soy sauce (3 tbsp)",
            "Sesame oil (1 tbsp)",
            "Ginger (1 inch, minced)",
            "Garlic (3 cloves, minced)",
            "Cornstarch (1 tbsp)",
            "Vegetable oil",
            "Rice for serving"
        ],
        instructions: [
            "Mix soy sauce, sesame oil, and cornstarch to make the sauce. Set aside.",
            "Heat wok or large pan over high heat. Add vegetable oil.",
            "Stir-fry chicken pieces for 4-5 minutes until golden. Remove and set aside.",
            "Add more oil, then stir-fry ginger and garlic for 30 seconds.",
            "Add vegetables in order of hardness: carrots first, then broccoli, then peppers.",
            "Return chicken to the wok, pour in the sauce, and toss to coat.",
            "Serve immediately over steamed rice."
        ],
        tips: [
            "Have all ingredients prepped before starting - stir-fry is fast!",
            "Don't overcrowd the wok - cook in batches if needed.",
            "Keep the heat high for that authentic wok flavor."
        ]
    },
    {
        id: 5,
        name: "Creamy Mushroom Risotto",
        category: "Italian",
        cuisine: "italian",
        description: "Luxuriously creamy Italian rice dish with earthy mushrooms and parmesan cheese.",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800",
        time: 40,
        difficulty: "medium",
        calories: 380,
        servings: 4,
        ingredients: [
            "Arborio rice (300g)",
            "Mixed mushrooms (400g)",
            "Vegetable stock (1L, warm)",
            "White wine (150ml)",
            "Parmesan cheese (100g)",
            "Shallots (2, diced)",
            "Butter (50g)",
            "Fresh thyme",
            "Garlic (2 cloves)",
            "Salt and pepper"
        ],
        instructions: [
            "Clean and slice mushrooms. Sauté in butter until golden. Set aside.",
            "In the same pan, sauté shallots and garlic in butter until soft.",
            "Add arborio rice and toast for 2 minutes, stirring constantly.",
            "Pour in white wine and stir until absorbed.",
            "Add warm stock one ladle at a time, stirring frequently. Wait until liquid is absorbed before adding more.",
            "Continue for about 18-20 minutes until rice is creamy but still al dente.",
            "Fold in mushrooms, parmesan, and remaining butter. Season to taste and serve."
        ],
        tips: [
            "Never rinse risotto rice - the starch is essential for creaminess.",
            "Keep stock warm throughout cooking - cold stock stops the cooking process.",
            "The risotto should have a 'wave-like' consistency when done."
        ]
    },
    {
        id: 6,
        name: "Vegetable Pad Thai",
        category: "Thai",
        cuisine: "thai",
        description: "Classic Thai street food with rice noodles, tofu, peanuts, and tangy tamarind sauce.",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800",
        time: 35,
        difficulty: "medium",
        calories: 340,
        servings: 4,
        ingredients: [
            "Rice noodles (250g)",
            "Firm tofu (200g, cubed)",
            "Bean sprouts (150g)",
            "Eggs (2)",
            "Garlic chives (bunch)",
            "Peanuts (crushed)",
            "Tamarind paste (3 tbsp)",
            "Fish sauce (2 tbsp)",
            "Palm sugar (2 tbsp)",
            "Lime wedges",
            "Dried shrimp (optional)"
        ],
        instructions: [
            "Soak rice noodles in warm water for 30 minutes until pliable. Drain.",
            "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
            "Heat oil in a wok. Fry tofu until golden. Push aside and scramble eggs.",
            "Add garlic chives and stir-fry for 30 seconds.",
            "Add noodles and sauce. Toss vigorously for 2-3 minutes.",
            "Add bean sprouts and toss briefly.",
            "Serve topped with peanuts, extra chives, and lime wedges."
        ],
        tips: [
            "Don't overcook the noodles - they should be soft but still slightly chewy.",
            "Have everything ready before you start - the cooking is very fast.",
            "Add a tablespoon of chili flakes for some heat if desired."
        ]
    },
    {
        id: 7,
        name: "Mexican Chicken Tacos",
        category: "Mexican",
        cuisine: "mexican",
        description: "Flavorful grilled chicken tacos with fresh salsa, guacamole, and tangy lime crema.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800",
        time: 35,
        difficulty: "easy",
        calories: 290,
        servings: 6,
        ingredients: [
            "Chicken thighs (600g)",
            "Corn tortillas (12)",
            "Lime (3)",
            "Cilantro (bunch)",
            "White onion (1)",
            "Jalapeño (2)",
            "Avocados (2)",
            "Sour cream (150g)",
            "Cumin (1 tsp)",
            "Chili powder (2 tsp)",
            "Garlic powder (1 tsp)"
        ],
        instructions: [
            "Season chicken with cumin, chili powder, garlic powder, salt, and lime juice.",
            "Grill or pan-fry chicken for 6-7 minutes per side until charred and cooked through.",
            "Let chicken rest for 5 minutes, then slice into thin strips.",
            "Make quick salsa: dice onion, jalapeño, and cilantro. Mix with lime juice and salt.",
            "Make guacamole: mash avocados with lime juice, salt, and diced onion.",
            "Make crema: mix sour cream with lime juice and a pinch of salt.",
            "Warm tortillas and assemble tacos with chicken, salsa, guacamole, and crema."
        ],
        tips: [
            "Use corn tortillas for authentic flavor, and warm them directly over a flame.",
            "Char the tortillas for extra smoky flavor.",
            "Add grilled corn and pickled onions for extra toppings."
        ]
    },
    {
        id: 8,
        name: "Japanese Ramen",
        category: "Japanese",
        cuisine: "japanese",
        description: "Rich and comforting bowl of ramen with tender pork, soft-boiled egg, and fresh toppings.",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800",
        time: 120,
        difficulty: "hard",
        calories: 580,
        servings: 4,
        ingredients: [
            "Ramen noodles (400g)",
            "Pork belly (500g)",
            "Pork bones (1kg)",
            "Soft boiled eggs (4)",
            "Green onions",
            "Nori sheets",
            "Soy sauce (4 tbsp)",
            "Mirin (2 tbsp)",
            "Miso paste (3 tbsp)",
            "Garlic (1 head)",
            "Ginger (3 inch)"
        ],
        instructions: [
            "Blanch pork bones, then simmer in fresh water with ginger and garlic for 4-6 hours for rich broth.",
            "Season pork belly with soy sauce, mirin, and sake. Roll and tie, then braise for 2 hours.",
            "Make soft-boiled eggs: cook for exactly 6.5 minutes, then marinate in soy mixture.",
            "Cook ramen noodles according to package instructions. Drain well.",
            "Strain broth and season with miso paste and soy sauce.",
            "Divide noodles among bowls. Ladle hot broth over noodles.",
            "Top with sliced pork, halved egg, nori, and sliced green onions."
        ],
        tips: [
            "The broth is the heart of ramen - take your time to make it rich.",
            "Marinate eggs overnight for the best flavor penetration.",
            "Add a dash of sesame oil and chili oil for extra depth."
        ]
    },
    {
        id: 9,
        name: "Chocolate Lava Cake",
        category: "Desserts",
        cuisine: "french",
        description: "Decadent individual chocolate cakes with a molten center, served with vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800",
        time: 25,
        difficulty: "medium",
        calories: 420,
        servings: 4,
        ingredients: [
            "Dark chocolate (200g)",
            "Butter (100g)",
            "Eggs (2)",
            "Egg yolks (2)",
            "Sugar (100g)",
            "Flour (50g)",
            "Vanilla extract (1 tsp)",
            "Cocoa powder for dusting",
            "Vanilla ice cream for serving"
        ],
        instructions: [
            "Preheat oven to 425°F (220°C). Butter and dust 4 ramekins with cocoa powder.",
            "Melt chocolate and butter together in a double boiler or microwave. Stir until smooth.",
            "Whisk eggs, yolks, and sugar until thick and pale, about 3 minutes.",
            "Fold chocolate mixture into egg mixture. Add vanilla.",
            "Sift in flour and fold gently until just combined.",
            "Divide batter among ramekins. Can refrigerate at this point for up to 24 hours.",
            "Bake for exactly 12-14 minutes until edges are set but center jiggles.",
            "Let rest 1 minute, then invert onto plates. Serve immediately with ice cream."
        ],
        tips: [
            "Don't overbake - the center should still be liquid when you remove from oven.",
            "The cakes continue cooking in the ramekin, so timing is crucial.",
            "Serve immediately as the centers will set as they cool."
        ]
    },
    {
        id: 10,
        name: "Greek Salad",
        category: "Mediterranean",
        cuisine: "mediterranean",
        description: "Fresh and vibrant Mediterranean salad with crisp vegetables and creamy feta cheese.",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800",
        time: 15,
        difficulty: "easy",
        calories: 180,
        servings: 4,
        ingredients: [
            "Cucumber (1 large)",
            "Tomatoes (4 medium)",
            "Red onion (1 small)",
            "Feta cheese (200g)",
            "Kalamata olives (100g)",
            "Extra virgin olive oil (4 tbsp)",
            "Red wine vinegar (2 tbsp)",
            "Dried oregano (1 tsp)",
            "Fresh parsley",
            "Salt and pepper"
        ],
        instructions: [
            "Cut cucumber into half-moons and tomatoes into wedges.",
            "Thinly slice red onion into rings.",
            "Combine vegetables in a large bowl.",
            "Add olives and crumbled feta cheese on top.",
            "Whisk olive oil, vinegar, oregano, salt, and pepper for dressing.",
            "Drizzle dressing over salad just before serving.",
            "Garnish with fresh parsley and serve."
        ],
        tips: [
            "Add the dressing just before serving to prevent sogginess.",
            "Use good quality feta - it makes a huge difference.",
            "Let the salad sit at room temperature for 15 minutes before serving for best flavor."
        ]
    },
    {
        id: 11,
        name: "Butter Chicken",
        category: "Indian",
        cuisine: "indian",
        description: "Creamy, aromatic Indian curry with tender chicken in a rich tomato-based sauce.",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
        time: 50,
        difficulty: "medium",
        calories: 450,
        servings: 4,
        ingredients: [
            "Chicken thighs (800g)",
            "Yogurt (200g)",
            "Tomato puree (400g)",
            "Heavy cream (200ml)",
            "Butter (100g)",
            "Ginger-garlic paste (3 tbsp)",
            "Garam masala (2 tsp)",
            "Kashmiri chili powder (1 tbsp)",
            "Fenugreek leaves (dried)",
            "Sugar (1 tsp)",
            "Fresh cilantro"
        ],
        instructions: [
            "Marinate chicken in yogurt, ginger-garlic paste, and half the spices for at least 1 hour.",
            "Grill or pan-fry marinated chicken until charred. Set aside.",
            "In a large pan, melt butter and sauté more ginger-garlic paste.",
            "Add tomato puree and cook for 10 minutes until oil separates.",
            "Add remaining spices and sugar. Pour in cream and mix well.",
            "Add grilled chicken pieces and simmer for 15 minutes.",
            "Crush dried fenugreek leaves between palms and add to the curry.",
            "Garnish with cilantro and serve with naan or rice."
        ],
        tips: [
            "Use Kashmiri chili powder for color without too much heat.",
            "Fresh cream balances the spices - don't skip it!",
            "Add a touch of honey if you like it slightly sweeter."
        ]
    },
    {
        id: 12,
        name: "Classic Caesar Salad",
        category: "American",
        cuisine: "american",
        description: "Crisp romaine lettuce with homemade Caesar dressing, parmesan, and crunchy croutons.",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800",
        time: 20,
        difficulty: "easy",
        calories: 220,
        servings: 4,
        ingredients: [
            "Romaine lettuce (2 heads)",
            "Parmesan cheese (50g)",
            "Bread for croutons",
            "Egg yolks (2)",
            "Anchovy fillets (4)",
            "Garlic (3 cloves)",
            "Lemon juice (3 tbsp)",
            "Dijon mustard (1 tsp)",
            "Olive oil (150ml)",
            "Worcestershire sauce (few dashes)"
        ],
        instructions: [
            "Make croutons: Cube bread, toss with olive oil and garlic, bake at 375°F for 10 minutes.",
            "Make dressing: Blend egg yolks, anchovies, garlic, lemon juice, mustard, and Worcestershire.",
            "Slowly drizzle in olive oil while blending until emulsified.",
            "Season dressing with pepper and extra parmesan.",
            "Wash and chop romaine lettuce into bite-sized pieces.",
            "Toss lettuce with dressing and half the parmesan.",
            "Top with croutons, remaining parmesan, and freshly ground black pepper."
        ],
        tips: [
            "For a lighter version, substitute Greek yogurt for half the egg yolks.",
            "Make extra croutons - they're addictive!",
            "Add grilled chicken for a complete meal."
        ]
    },
    {
        id: 13,
        name: "Shrimp Scampi",
        category: "Italian",
        cuisine: "italian",
        description: "Succulent shrimp sautéed in garlic butter and white wine, served over linguine.",
        image: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?w=800",
        time: 25,
        difficulty: "easy",
        calories: 380,
        servings: 4,
        ingredients: [
            "Large shrimp (500g, peeled)",
            "Linguine (400g)",
            "Butter (80g)",
            "Garlic (6 cloves, minced)",
            "White wine (150ml)",
            "Lemon (2)",
            "Red pepper flakes",
            "Fresh parsley",
            "Salt and pepper"
        ],
        instructions: [
            "Cook linguine according to package directions. Reserve 1 cup pasta water before draining.",
            "In a large skillet, melt butter over medium heat.",
            "Add garlic and red pepper flakes, sauté for 1 minute until fragrant.",
            "Add shrimp and cook 2 minutes per side until pink. Remove shrimp.",
            "Pour in white wine and lemon juice. Simmer for 2 minutes.",
            "Return shrimp to the pan. Add pasta water if needed for sauce.",
            "Toss with pasta and fresh parsley. Serve immediately."
        ],
        tips: [
            "Don't overcook the shrimp - they become rubbery.",
            "Use the reserved pasta water to adjust sauce consistency.",
            "Add a splash of heavy cream for an extra luxurious sauce."
        ]
    },
    {
        id: 14,
        name: "Beef Tacos",
        category: "Mexican",
        cuisine: "mexican",
        description: "Seasoned ground beef tacos with all the fixings - cheese, lettuce, and fresh salsa.",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800",
        time: 30,
        difficulty: "easy",
        calories: 340,
        servings: 6,
        ingredients: [
            "Ground beef (500g)",
            "Taco shells (12)",
            "Taco seasoning (2 tbsp)",
            "Shredded lettuce",
            "Diced tomatoes",
            "Shredded cheddar",
            "Sour cream",
            "Diced onion",
            "Cilantro",
            "Lime wedges"
        ],
        instructions: [
            "Brown ground beef in a large skillet over medium-high heat.",
            "Drain excess fat, then add taco seasoning and 1/2 cup water.",
            "Simmer for 5 minutes until sauce thickens.",
            "Warm taco shells according to package directions.",
            "Fill shells with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, onion, and cilantro.",
            "Squeeze lime juice over top and serve immediately."
        ],
        tips: [
            "Let the meat get a nice brown color before adding seasoning for better flavor.",
            "Set up a taco bar and let everyone build their own!",
            "Use leftover seasoned beef for nachos or burritos."
        ]
    },
    {
        id: 15,
        name: "Vegetable Curry",
        category: "Indian",
        cuisine: "indian",
        description: "Hearty and healthy vegetable curry with potatoes, cauliflower, and chickpeas in aromatic sauce.",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800",
        time: 45,
        difficulty: "easy",
        calories: 280,
        servings: 4,
        ingredients: [
            "Cauliflower florets (300g)",
            "Potatoes (2, cubed)",
            "Chickpeas (400g can, drained)",
            "Spinach (200g)",
            "Onion (1 large, diced)",
            "Tomatoes (2, chopped)",
            "Curry powder (3 tbsp)",
            "Coconut milk (400ml)",
            "Ginger (1 inch, minced)",
            "Garlic (3 cloves, minced)",
            "Vegetable oil"
        ],
        instructions: [
            "Heat oil in a large pot. Sauté onion until golden.",
            "Add ginger and garlic, cook for 1 minute.",
            "Add curry powder and toast for 30 seconds.",
            "Add potatoes and cauliflower. Stir to coat with spices.",
            "Pour in tomatoes and coconut milk. Bring to a boil.",
            "Reduce heat and simmer for 20 minutes until vegetables are tender.",
            "Stir in chickpeas and spinach. Cook until spinach wilts.",
            "Serve with rice or naan bread."
        ],
        tips: [
            "Add vegetables in order of cooking time - harder ones first.",
            "For extra creamy curry, blend half and add back.",
            "Top with fresh cilantro and a drizzle of coconut cream."
        ]
    },
    {
        id: 16,
        name: "Classic Pancakes",
        category: "American",
        cuisine: "american",
        description: "Fluffy American-style pancakes served with maple syrup and fresh berries.",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800",
        time: 25,
        difficulty: "easy",
        calories: 320,
        servings: 4,
        ingredients: [
            "All-purpose flour (250g)",
            "Baking powder (2 tsp)",
            "Sugar (2 tbsp)",
            "Salt (1/2 tsp)",
            "Milk (250ml)",
            "Egg (1)",
            "Melted butter (40g)",
            "Vanilla extract (1 tsp)",
            "Maple syrup",
            "Fresh berries",
            "Extra butter for serving"
        ],
        instructions: [
            "Whisk together flour, baking powder, sugar, and salt in a large bowl.",
            "In another bowl, mix milk, egg, melted butter, and vanilla.",
            "Pour wet ingredients into dry. Stir until just combined - lumps are okay!",
            "Let batter rest for 5 minutes.",
            "Heat a non-stick pan over medium heat. Lightly grease.",
            "Pour 1/4 cup batter per pancake. Cook until bubbles form on surface.",
            "Flip and cook 1-2 minutes more until golden brown.",
            "Serve stacked with butter, maple syrup, and fresh berries."
        ],
        tips: [
            "Don't overmix the batter - it makes tough pancakes.",
            "Let the pan heat properly before cooking - droplets of water should sizzle.",
            "Keep cooked pancakes warm in a 200°F oven while cooking the rest."
        ]
    },
    {
        id: 17,
        name: "Tom Yum Soup",
        category: "Thai",
        cuisine: "thai",
        description: "Hot and sour Thai soup with shrimp, mushrooms, and aromatic herbs.",
        image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=800",
        time: 30,
        difficulty: "medium",
        calories: 180,
        servings: 4,
        ingredients: [
            "Shrimp (300g)",
            "Chicken stock (1L)",
            "Mushrooms (200g)",
            "Lemongrass (2 stalks)",
            "Galangal (3 slices)",
            "Kaffir lime leaves (4)",
            "Fish sauce (3 tbsp)",
            "Lime juice (4 tbsp)",
            "Thai chilies (4)",
            "Fresh cilantro",
            "Shallots (2)"
        ],
        instructions: [
            "Bruise lemongrass stalks and slice mushrooms.",
            "Bring chicken stock to a boil with lemongrass, galangal, and lime leaves.",
            "Add mushrooms and simmer for 5 minutes.",
            "Add shrimp and cook until pink, about 3 minutes.",
            "Remove from heat. Add fish sauce, lime juice, and sliced chilies.",
            "Taste and adjust seasoning - should be sour, salty, and spicy.",
            "Garnish with cilantro and serve immediately."
        ],
        tips: [
            "Don't boil after adding lime juice or it becomes bitter.",
            "Adjust the number of chilies to control heat level.",
            "Add coconut milk for a creamier Tom Kha version."
        ]
    },
    {
        id: 18,
        name: "Spinach Stuffed Chicken",
        category: "American",
        cuisine: "american",
        description: "Juicy chicken breasts stuffed with creamy spinach and melted cheese.",
        image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=800",
        time: 45,
        difficulty: "medium",
        calories: 420,
        servings: 4,
        ingredients: [
            "Chicken breasts (4 large)",
            "Fresh spinach (200g)",
            "Cream cheese (100g)",
            "Parmesan cheese (50g)",
            "Garlic (3 cloves, minced)",
            "Sun-dried tomatoes (50g)",
            "Mozzarella cheese (100g)",
            "Olive oil",
            "Salt and pepper",
            "Toothpicks for securing"
        ],
        instructions: [
            "Preheat oven to 375°F (190°C).",
            "Sauté spinach with garlic until wilted. Drain excess liquid.",
            "Mix spinach with cream cheese, parmesan, and diced sun-dried tomatoes.",
            "Cut a pocket horizontally in each chicken breast.",
            "Stuff each pocket with spinach mixture and secure with toothpicks.",
            "Season outside with salt, pepper, and olive oil.",
            "Sear chicken in oven-safe skillet until golden on both sides.",
            "Transfer to oven and bake for 20-25 minutes until cooked through.",
            "Let rest 5 minutes before serving."
        ],
        tips: [
            "Don't cut all the way through - leave one side connected.",
            "Use toothpicks to secure and remove before serving.",
            "Let chicken come to room temperature before cooking for more even cooking."
        ]
    },
    {
        id: 19,
        name: "Egg Fried Rice",
        category: "Chinese",
        cuisine: "chinese",
        description: "Quick and satisfying fried rice with eggs, vegetables, and savory soy sauce.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",
        time: 20,
        difficulty: "easy",
        calories: 340,
        servings: 4,
        ingredients: [
            "Day-old rice (4 cups)",
            "Eggs (3)",
            "Carrots (1, diced)",
            "Peas (100g)",
            "Green onions (4)",
            "Soy sauce (3 tbsp)",
            "Sesame oil (1 tbsp)",
            "Vegetable oil",
            "Garlic (2 cloves, minced)",
            "White pepper"
        ],
        instructions: [
            "Use day-old refrigerated rice - fresh rice becomes mushy.",
            "Heat wok over high heat. Add oil and scramble eggs. Set aside.",
            "Add more oil. Stir-fry carrots and peas for 2 minutes.",
            "Add garlic and cook for 30 seconds.",
            "Add rice and break up any clumps. Stir-fry for 3-4 minutes.",
            "Add soy sauce and toss to coat evenly.",
            "Return eggs to wok along with sesame oil and white pepper.",
            "Garnish with green onions and serve immediately."
        ],
        tips: [
            "Cold rice fries better - make rice a day ahead.",
            "Keep the heat high throughout for wok hei flavor.",
            "Add protein like shrimp, chicken, or ham for extra heartiness."
        ]
    },
    {
        id: 20,
        name: "Tiramisu",
        category: "Desserts",
        cuisine: "italian",
        description: "Classic Italian no-bake dessert with layers of coffee-soaked ladyfingers and mascarpone cream.",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800",
        time: 40,
        difficulty: "medium",
        calories: 380,
        servings: 8,
        ingredients: [
            "Ladyfinger cookies (300g)",
            "Mascarpone cheese (500g)",
            "Heavy cream (250ml)",
            "Sugar (100g)",
            "Espresso coffee (300ml, cooled)",
            "Coffee liqueur (3 tbsp)",
            "Egg yolks (4)",
            "Cocoa powder",
            "Vanilla extract"
        ],
        instructions: [
            "Beat egg yolks with sugar until thick and pale.",
            "Add mascarpone and vanilla. Mix until smooth.",
            "In separate cream to stiff peaks.",
            "Fold whipped cream into mascarpone bowl, whip heavy mixture gently.",
            "Mix espresso with coffee liqueur.",
            "Dip ladyfingers briefly in coffee mixture. Don't soak!",
            "Arrange ladyfingers in single layer in dish.",
            "Spread half the cream mixture. Repeat layers.",
            "Refrigerate for at least 4 hours or overnight.",
            "Dust with cocoa powder before serving."
        ],
        tips: [
            "Dip cookies quickly - too long and they become soggy.",
            "Let it chill overnight for best flavor and texture.",
            "Dust cocoa powder right before serving to prevent clumps."
        ]
    },
    {
        id: 21,
        name: "Mediterranean Quinoa Bowl",
        category: "Mediterranean",
        cuisine: "mediterranean",
        description: "Healthy grain bowl with quinoa, roasted vegetables, hummus, and tangy feta.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
        time: 35,
        difficulty: "easy",
        calories: 320,
        servings: 4,
        ingredients: [
            "Quinoa (200g)",
            "Chickpeas (400g can)",
            "Cucumber (1)",
            "Cherry tomatoes (200g)",
            "Red onion (1 small)",
            "Feta cheese (100g)",
            "Hummus (150g)",
            "Kalamata olives (50g)",
            "Olive oil",
            "Lemon juice",
            "Fresh herbs"
        ],
        instructions: [
            "Cook quinoa according to package directions. Let cool.",
            "Roast chickpeas with olive oil and spices at 400°F for 20 minutes.",
            "Dice cucumber, halve tomatoes, and slice onion.",
            "Make dressing: whisk olive oil, lemon juice, salt, and oregano.",
            "Assemble bowls: base of quinoa, arranged vegetables on top.",
            "Add roasted chickpeas, olives, and a generous dollop of hummus.",
            "Crumble feta over top and drizzle with dressing.",
            "Garnish with fresh herbs and serve."
        ],
        tips: [
            "Make extra roasted chickpeas - they're great for snacking.",
            "This bowl is great for meal prep - assemble just before eating.",
            "Add grilled chicken or falafel for extra protein."
        ]
    },
    {
        id: 22,
        name: "Honey Garlic Salmon",
        category: "American",
        cuisine: "american",
        description: "Perfectly glazed salmon fillets with a sweet and savory honey garlic sauce.",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
        time: 25,
        difficulty: "easy",
        calories: 380,
        servings: 4,
        ingredients: [
            "Salmon fillets (4)",
            "Honey (4 tbsp)",
            "Soy sauce (3 tbsp)",
            "Garlic (4 cloves, minced)",
            "Ginger (1 tbsp, minced)",
            "Lemon juice (2 tbsp)",
            "Olive oil",
            "Sesame seeds",
            "Green onions"
        ],
        instructions: [
            "Mix honey, soy sauce, garlic, ginger, and lemon juice for glaze.",
            "Pat salmon dry and season with salt and pepper.",
            "Heat olive oil in an oven-safe skillet over medium-high heat.",
            "Sear salmon skin-side up for 4 minutes until golden.",
            "Flip salmon. Pour glaze around the fillets.",
            "Transfer to 400°F oven for 8-10 minutes.",
            "Baste with glaze from pan while cooking.",
            "Garnish with sesame seeds and green onions."
        ],
        tips: [
            "Pat salmon completely dry for the best sear.",
            "Don't move the salmon while searing - let the crust form.",
            "The glaze will thicken as it cooks - don't worry if it looks too liquid."
        ]
    }
];

// =====================================================
// APP STATE
// =====================================================
let appState = {
    favorites: JSON.parse(localStorage.getItem('recipeNestFavorites')) || [],
    recentRecipes: JSON.parse(localStorage.getItem('recipeNestRecent')) || [],
    searchQuery: '',
    filteredRecipes: [...recipes],
    displayedRecipes: 12,
    theme: localStorage.getItem('recipeNestTheme') || 'light',
    timerInterval: null,
    timerSeconds: 0,
    timerRunning: false
};

// =====================================================
// DOM ELEMENTS
// =====================================================
const elements = {
    preloader: document.getElementById('preloader'),
    scrollProgress: document.getElementById('scrollProgress'),
    header: document.getElementById('header'),
    searchToggle: document.getElementById('searchToggle'),
    searchOverlay: document.getElementById('searchOverlay'),
    closeSearch: document.getElementById('closeSearch'),
    mainSearchInput: document.getElementById('mainSearchInput'),
    mainSearchBtn: document.getElementById('mainSearchBtn'),
    cuisineFilter: document.getElementById('cuisineFilter'),
    difficultyFilter: document.getElementById('difficultyFilter'),
    timeFilter: document.getElementById('timeFilter'),
    searchResults: document.getElementById('searchResults'),
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    mobileNav: document.getElementById('mobileNav'),
    heroSearchInput: document.getElementById('heroSearchInput'),
    heroSearchBtn: document.getElementById('heroSearchBtn'),
    searchSuggestions: document.getElementById('searchSuggestions'),
    featuredTrack: document.getElementById('featuredTrack'),
    featuredPrev: document.getElementById('featuredPrev'),
    featuredNext: document.getElementById('featuredNext'),
    recipesGrid: document.getElementById('recipesGrid'),
    recipeCount: document.getElementById('recipeCount'),
    loadMoreBtn: document.getElementById('loadMoreRecipes'),
    sortRecipes: document.getElementById('sortRecipes'),
    favoritesGrid: document.getElementById('favoritesGrid'),
    emptyFavorites: document.getElementById('emptyFavorites'),
    recentGrid: document.getElementById('recentGrid'),
    recipeModal: document.getElementById('recipeModal'),
    modalClose: document.getElementById('modalClose'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalContent: document.getElementById('modalContent'),
    recipeOfDayImage: document.getElementById('recipeOfDayImage'),
    recipeOfDayTitle: document.getElementById('recipeOfDayTitle'),
    recipeOfDayDescription: document.getElementById('recipeOfDayDescription'),
    recipeOfDayTime: document.getElementById('recipeOfDayTime'),
    recipeOfDayCalories: document.getElementById('recipeOfDayCalories'),
    recipeOfDayDifficulty: document.getElementById('recipeOfDayDifficulty'),
    recipeOfDayServings: document.getElementById('recipeOfDayServings'),
    viewRecipeOfDay: document.getElementById('viewRecipeOfDay'),
    saveRecipeOfDay: document.getElementById('saveRecipeOfDay'),
    timerModal: document.getElementById('timerModal'),
    timerValue: document.getElementById('timerValue'),
    timerHours: document.getElementById('timerHours'),
    timerMinutes: document.getElementById('timerMinutes'),
    timerSeconds: document.getElementById('timerSeconds'),
    timerStart: document.getElementById('timerStart'),
    timerPause: document.getElementById('timerPause'),
    timerReset: document.getElementById('timerReset'),
    timerClose: document.querySelector('.timer-close'),
    converterModal: document.getElementById('converterModal'),
    converterClose: document.querySelector('.converter-close'),
    converterInput: document.getElementById('converterInput'),
    converterOutput: document.getElementById('converterOutput'),
    converterFrom: document.getElementById('converterFrom'),
    converterTo: document.getElementById('converterTo'),
    swapUnits: document.getElementById('swapUnits'),
    converterTypeBtns: document.querySelectorAll('.type-btn'),
    cookingTimer: document.getElementById('cookingTimer'),
    unitConverter: document.getElementById('unitConverter'),
    nutritionCalculator: document.getElementById('nutritionCalculator'),
    shoppingList: document.getElementById('shoppingList'),
    backToTop: document.getElementById('backToTop'),
    newsletterForm: document.getElementById('newsletterForm'),
    categoryPills: document.querySelectorAll('.category-pill'),
    categoryCards: document.querySelectorAll('.category-card')
};

// =====================================================
// INITIALIZATION
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initScrollProgress();
    initHeaderScroll();
    initSearch();
    initTheme();
    initMobileMenu();
    initHeroSearch();
    initCarousel();
    initRecipesGrid();
    initRecipeOfDay();
    initFavorites();
    initRecentRecipes();
    initModals();
    initTimer();
    initConverter();
    initCookingTools();
    initBackToTop();
    initNewsletter();
    initCategories();
    initCounterAnimation();
});

// =====================================================
// PRELOADER
// =====================================================
function initPreloader() {
    setTimeout(() => {
        elements.preloader.classList.add('hidden');
    }, 2000);
}

// =====================================================
// SCROLL PROGRESS
// =====================================================
function initScrollProgress() {
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.scrollY;
        const scrollable = documentHeight - windowHeight;
        const scrollPercentage = (scrollTop / scrollable) * 100;
        
        elements.scrollProgress.style.width = `${scrollPercentage}%`;
    });
}

// =====================================================
// HEADER SCROLL EFFECT
// =====================================================
function initHeaderScroll() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            elements.header.classList.add('scrolled');
        } else {
            elements.header.classList.remove('scrolled');
        }
    });
}

// =====================================================
// SEARCH FUNCTIONALITY
// =====================================================
function initSearch() {
    // Toggle search overlay
    elements.searchToggle.addEventListener('click', () => {
        elements.searchOverlay.classList.add('active');
        elements.mainSearchInput.focus();
    });

    elements.closeSearch.addEventListener('click', closeSearch);
    elements.searchOverlay.addEventListener('click', (e) => {
        if (e.target === elements.searchOverlay) closeSearch();
    });

    // Search input
    elements.mainSearchInput.addEventListener('input', debounce(performSearch, 300));
    elements.mainSearchBtn.addEventListener('click', performSearch);

    // Filters
    elements.cuisineFilter.addEventListener('change', performSearch);
    elements.difficultyFilter.addEventListener('change', performSearch);
    elements.timeFilter.addEventListener('change', performSearch);

    function closeSearch() {
        elements.searchOverlay.classList.remove('active');
    }
}

function performSearch() {
    const query = elements.mainSearchInput.value.toLowerCase();
    const cuisine = elements.cuisineFilter.value;
    const difficulty = elements.difficultyFilter.value;
    const time = elements.timeFilter.value;

    appState.filteredRecipes = recipes.filter(recipe => {
        const matchesQuery = recipe.name.toLowerCase().includes(query) ||
                           recipe.description.toLowerCase().includes(query) ||
                           recipe.ingredients.some(i => i.toLowerCase().includes(query));
        
        const matchesCuisine = !cuisine || recipe.cuisine === cuisine;
        const matchesDifficulty = !difficulty || recipe.difficulty === difficulty;
        const matchesTime = !time || recipe.time <= parseInt(time);

        return matchesQuery && matchesCuisine && matchesDifficulty && matchesTime;
    });

    displaySearchResults();
    appState.displayedRecipes = 12;
    displayRecipes();
    elements.recipeCount.textContent = appState.filteredRecipes.length;
}

function displaySearchResults() {
    const results = appState.filteredRecipes.slice(0, 6);
    
    if (results.length === 0) {
        elements.searchResults.innerHTML = '<p class="no-results">No recipes found. Try different search terms.</p>';
        return;
    }

    elements.searchResults.innerHTML = results.map(recipe => `
        <div class="search-result-item" data-id="${recipe.id}">
            <img src="${recipe.image}" alt="${recipe.name}">
            <div class="search-result-info">
                <h4>${recipe.name}</h4>
                <span>${recipe.cuisine} • ${recipe.time} min</span>
            </div>
        </div>
    `).join('');

    // Add click handlers
    document.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
            const recipeId = parseInt(item.dataset.id);
            openRecipeModal(recipeId);
            closeSearchOverlay();
        });
    });
}

function closeSearchOverlay() {
    elements.searchOverlay.classList.remove('active');
}

// =====================================================
// HERO SEARCH
// =====================================================
function initHeroSearch() {
    elements.heroSearchBtn.addEventListener('click', () => {
        const query = elements.heroSearchInput.value;
        if (query) searchRecipe(query);
    });

    elements.heroSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = elements.heroSearchInput.value;
            if (query) searchRecipe(query);
        }
    });

    // Suggestion chips
    elements.searchSuggestions.querySelectorAll('.suggestion-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const query = chip.dataset.search;
            elements.heroSearchInput.value = query;
            searchRecipe(query);
        });
    });
}

function searchRecipe(query) {
    elements.mainSearchInput.value = query;
    elements.searchOverlay.classList.add('active');
    performSearch();
    
    // Scroll to recipes section
    setTimeout(() => {
        document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
    }, 300);
}

// =====================================================
// THEME TOGGLE
// =====================================================
function initTheme() {
    document.documentElement.setAttribute('data-theme', appState.theme);
    
    elements.themeToggle.addEventListener('click', () => {
        appState.theme = appState.theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', appState.theme);
        localStorage.setItem('recipeNestTheme', appState.theme);
        
        const icon = elements.themeToggle.querySelector('i');
        icon.className = appState.theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    });
}

// =====================================================
// MOBILE MENU
// =====================================================
function initMobileMenu() {
    elements.mobileMenuToggle.addEventListener('click', () => {
        elements.mobileNav.classList.toggle('active');
        
        // Animate hamburger
        const spans = elements.mobileMenuToggle.querySelectorAll('span');
        if (elements.mobileNav.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            elements.mobileNav.classList.remove('active');
        });
    });
}

// =====================================================
// RECIPE CAROUSEL
// =====================================================
function initCarousel() {
    const featured = recipes.slice(0, 8);
    
    elements.featuredTrack.innerHTML = featured.map(recipe => createRecipeCard(recipe)).join('');
    
    // Carousel navigation
    let currentPosition = 0;
    const cardWidth = 350;
    const maxPosition = Math.max(0, (featured.length * cardWidth) - (window.innerWidth - 100));

    elements.featuredNext.addEventListener('click', () => {
        currentPosition = Math.min(currentPosition + cardWidth, maxPosition);
        elements.featuredTrack.style.transform = `translateX(-${currentPosition}px)`;
    });

    elements.featuredPrev.addEventListener('click', () => {
        currentPosition = Math.max(currentPosition - cardWidth, 0);
        elements.featuredTrack.style.transform = `translateX(-${currentPosition}px)`;
    });

    // Add click handlers for cards
    document.querySelectorAll('.featured-carousel .recipe-card').forEach(card => {
        card.addEventListener('click', () => {
            const recipeId = parseInt(card.dataset.id);
            openRecipeModal(recipeId);
        });
    });
}

// =====================================================
// RECIPES GRID
// =====================================================
function initRecipesGrid() {
    displayRecipes();
    updateRecipeCount();

    elements.loadMoreBtn.addEventListener('click', loadMoreRecipes);
    elements.sortRecipes.addEventListener('change', sortRecipes);
}

function displayRecipes() {
    const sorted = sortRecipesArray([...appState.filteredRecipes]);
    const displayed = sorted.slice(0, appState.displayedRecipes);
    
    elements.recipesGrid.innerHTML = displayed.map(recipe => createRecipeCard(recipe)).join('');
    
    // Add click handlers
    document.querySelectorAll('.recipes-grid .recipe-card').forEach(card => {
        card.addEventListener('click', () => {
            const recipeId = parseInt(card.dataset.id);
            openRecipeModal(recipeId);
        });
    });

    // Show/hide load more button
    if (appState.filteredRecipes.length <= appState.displayedRecipes) {
        elements.loadMoreBtn.style.display = 'none';
    } else {
        elements.loadMoreBtn.style.display = 'inline-flex';
    }
}

function createRecipeCard(recipe) {
    const isFavorite = appState.favorites.includes(recipe.id);
    
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <div class="recipe-card-image">
                <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
                <span class="recipe-card-badge">
                    <i class="fas fa-clock"></i> ${recipe.time} min
                </span>
                <button class="recipe-card-favorite ${isFavorite ? 'active' : ''}" data-id="${recipe.id}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="recipe-card-content">
                <span class="recipe-card-category">${recipe.cuisine}</span>
                <h3 class="recipe-card-title">${recipe.name}</h3>
                <p class="recipe-card-description">${recipe.description}</p>
                <div class="recipe-card-meta">
                    <div class="recipe-card-info">
                        <span><i class="fas fa-fire"></i> ${recipe.calories} cal</span>
                        <span><i class="fas fa-users"></i> ${recipe.servings}</span>
                    </div>
                    <span class="recipe-difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
            </div>
        </div>
    `;
}

function loadMoreRecipes() {
    appState.displayedRecipes += 12;
    displayRecipes();
}

function sortRecipes() {
    appState.displayedRecipes = 12;
    displayRecipes();
}

function sortRecipesArray(recipesArray) {
    const sortBy = elements.sortRecipes.value;
    
    switch(sortBy) {
        case 'popular':
            return recipesArray.sort((a, b) => b.calories - a.calories);
        case 'newest':
            return recipesArray.sort((a, b) => b.id - a.id);
        case 'quickest':
            return recipesArray.sort((a, b) => a.time - b.time);
        case 'easiest':
            const difficultyOrder = { easy: 1, medium: 2, hard: 3 };
            return recipesArray.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
        default:
            return recipesArray;
    }
}

function updateRecipeCount() {
    elements.recipeCount.textContent = appState.filteredRecipes.length;
}

// =====================================================
// RECIPE OF THE DAY
// =====================================================
function initRecipeOfDay() {
    const today = new Date();
    const recipeOfDayIndex = today.getDate() % recipes.length;
    const recipeOfDay = recipes[recipeOfDayIndex];
    
    elements.recipeOfDayImage.style.backgroundImage = `url(${recipeOfDay.image})`;
    elements.recipeOfDayTitle.textContent = recipeOfDay.name;
    elements.recipeOfDayDescription.textContent = recipeOfDay.description;
    elements.recipeOfDayTime.textContent = `${recipeOfDay.time} min`;
    elements.recipeOfDayCalories.textContent = `${recipeOfDay.calories} cal`;
    elements.recipeOfDayDifficulty.textContent = recipeOfDay.difficulty;
    elements.recipeOfDayServings.textContent = `${recipeOfDay.servings} servings`;
    
    // Store current recipe of day for actions
    elements.viewRecipeOfDay.dataset.id = recipeOfDay.id;
    elements.saveRecipeOfDay.dataset.id = recipeOfDay.id;
    
    elements.viewRecipeOfDay.addEventListener('click', () => {
        openRecipeModal(recipeOfDay.id);
    });
    
    elements.saveRecipeOfDay.addEventListener('click', () => {
        toggleFavorite(recipeOfDay.id);
        const btn = elements.saveRecipeOfDay;
        btn.classList.toggle('active');
        const icon = btn.querySelector('i');
        icon.className = appState.favorites.includes(recipeOfDay.id) ? 'fas fa-heart' : 'far fa-heart';
    });
}

// =====================================================
// RECIPE MODAL
// =====================================================
function initModals() {
    elements.modalClose.addEventListener('click', closeRecipeModal);
    elements.modalOverlay.addEventListener('click', closeRecipeModal);
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeRecipeModal();
    });
}

function openRecipeModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;
    
    // Add to recent recipes
    addToRecent(recipeId);
    
    const isFavorite = appState.favorites.includes(recipeId);
    
    elements.modalContent.innerHTML = `
        <div class="recipe-detail-header">
            <img src="${recipe.image}" alt="${recipe.name}">
            <div class="recipe-detail-overlay">
                <h2 class="recipe-detail-title">${recipe.name}</h2>
            </div>
        </div>
        
        <div class="recipe-detail-body">
            <div class="recipe-detail-meta">
                <div class="meta-item">
                    <i class="fas fa-clock"></i>
                    <span>${recipe.time} minutes</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-fire"></i>
                    <span>${recipe.calories} calories</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-signal"></i>
                    <span>${recipe.difficulty}</span>
                </div>
                <div class="meta-item">
                    <i class="fas fa-users"></i>
                    <span>${recipe.servings} servings</span>
                </div>
            </div>
            
            <p class="recipe-day-description" style="margin-bottom: 30px;">${recipe.description}</p>
            
            <div class="recipe-section">
                <h3 class="recipe-section-title">
                    <i class="fas fa-list-ul"></i>
                    Ingredients
                </h3>
                <div class="ingredients-list">
                    ${recipe.ingredients.map((ingredient, index) => `
                        <div class="ingredient-item" data-index="${index}">
                            <div class="ingredient-checkbox">
                                <i class="fas fa-check"></i>
                            </div>
                            <span>${ingredient}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="recipe-section">
                <h3 class="recipe-section-title">
                    <i class="fas fa-clipboard-list"></i>
                    Instructions
                </h3>
                <div class="instructions-list">
                    ${recipe.instructions.map((instruction, index) => `
                        <div class="instruction-item">
                            <div class="instruction-number">${index + 1}</div>
                            <p class="instruction-text">${instruction}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="recipe-section">
                <h3 class="recipe-section-title">
                    <i class="fas fa-lightbulb"></i>
                    Chef's Tips
                </h3>
                <div class="tips-list">
                    ${recipe.tips.map(tip => `
                        <div class="tip-item">
                            <i class="fas fa-star"></i>
                            <span class="tip-text">${tip}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="recipe-detail-actions">
                <button class="btn-primary" id="modalSaveRecipe">
                    <i class="fas fa-heart ${isFavorite ? 'fas' : 'far'}"></i>
                    ${isFavorite ? 'Saved' : 'Save Recipe'}
                </button>
                <button class="btn-secondary" id="modalPrintRecipe">
                    <i class="fas fa-print"></i>
                    Print Recipe
                </button>
            </div>
        </div>
    `;
    
    // Add event handlers
    document.getElementById('modalSaveRecipe').addEventListener('click', () => {
        toggleFavorite(recipeId);
        openRecipeModal(recipeId); // Refresh modal
    });
    
    document.getElementById('modalPrintRecipe').addEventListener('click', () => {
        window.print();
    });
    
    // Ingredient checkboxes
    document.querySelectorAll('.ingredient-item').forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('checked');
        });
    });
    
    elements.recipeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRecipeModal() {
    elements.recipeModal.classList.remove('active');
    document.body.style.overflow = '';
}

// =====================================================
// FAVORITES
// =====================================================
function initFavorites() {
    updateFavoritesDisplay();
    
    // Event delegation for favorite buttons
    document.addEventListener('click', (e) => {
        const favoriteBtn = e.target.closest('.recipe-card-favorite');
        if (favoriteBtn) {
            e.stopPropagation();
            const recipeId = parseInt(favoriteBtn.dataset.id);
            toggleFavorite(recipeId);
            updateFavoritesDisplay();
            displayRecipes(); // Refresh main grid
        }
    });
}

function toggleFavorite(recipeId) {
    const index = appState.favorites.indexOf(recipeId);
    
    if (index > -1) {
        appState.favorites.splice(index, 1);
    } else {
        appState.favorites.push(recipeId);
    }
    
    localStorage.setItem('recipeNestFavorites', JSON.stringify(appState.favorites));
}

function updateFavoritesDisplay() {
    const favoriteRecipes = recipes.filter(r => appState.favorites.includes(r.id));
    
    if (favoriteRecipes.length === 0) {
        elements.favoritesGrid.style.display = 'none';
        elements.emptyFavorites.style.display = 'block';
    } else {
        elements.favoritesGrid.style.display = 'grid';
        elements.emptyFavorites.style.display = 'none';
        elements.favoritesGrid.innerHTML = favoriteRecipes.map(recipe => createRecipeCard(recipe)).join('');
        
        // Add click handlers
        document.querySelectorAll('.favorites-grid .recipe-card').forEach(card => {
            card.addEventListener('click', () => {
                const recipeId = parseInt(card.dataset.id);
                openRecipeModal(recipeId);
            });
        });
    }
}

// =====================================================
// RECENT RECIPES
// =====================================================
function initRecentRecipes() {
    displayRecentRecipes();
}

function addToRecent(recipeId) {
    // Remove if already exists
    appState.recentRecipes = appState.recentRecipes.filter(id => id !== recipeId);
    
    // Add to beginning
    appState.recentRecipes.unshift(recipeId);
    
    // Keep only last 8
    appState.recentRecipes = appState.recentRecipes.slice(0, 8);
    
    localStorage.setItem('recipeNestRecent', JSON.stringify(appState.recentRecipes));
    
    displayRecentRecipes();
}

function displayRecentRecipes() {
    const recentRecipes = recipes.filter(r => appState.recentRecipes.includes(r.id));
    
    if (recentRecipes.length === 0) {
        elements.recentGrid.innerHTML = '<p class="no-recent">No recently viewed recipes. Start exploring!</p>';
    } else {
        elements.recentGrid.innerHTML = recentRecipes.map(recipe => createRecipeCard(recipe)).join('');
        
        // Add click handlers
        document.querySelectorAll('.recent-grid .recipe-card').forEach(card => {
            card.addEventListener('click', () => {
                const recipeId = parseInt(card.dataset.id);
                openRecipeModal(recipeId);
            });
        });
    }
}

// =====================================================
// TIMER
// =====================================================
function initTimer() {
    elements.cookingTimer.addEventListener('click', () => {
        elements.timerModal.classList.add('active');
    });

    elements.timerClose.addEventListener('click', closeTimerModal);
    elements.timerModal.querySelector('.modal-overlay').addEventListener('click', closeTimerModal);

    elements.timerStart.addEventListener('click', startTimer);
    elements.timerPause.addEventListener('click', pauseTimer);
    elements.timerReset.addEventListener('click', resetTimer);

    // Preset buttons
    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const seconds = parseInt(btn.dataset.time);
            appState.timerSeconds = seconds;
            updateTimerDisplay();
        });
    });
}

function closeTimerModal() {
    elements.timerModal.classList.remove('active');
}

function startTimer() {
    if (!appState.timerRunning) {
        // Get time from inputs if timer is 0
        if (appState.timerSeconds === 0) {
            const hours = parseInt(elements.timerHours.value) || 0;
            const minutes = parseInt(elements.timerMinutes.value) || 0;
            const secs = parseInt(elements.timerSeconds.value) || 0;
            appState.timerSeconds = (hours * 3600) + (minutes * 60) + secs;
        }
        
        if (appState.timerSeconds > 0) {
            appState.timerRunning = true;
            appState.timerInterval = setInterval(() => {
                appState.timerSeconds--;
                updateTimerDisplay();
                
                if (appState.timerSeconds <= 0) {
                    clearInterval(appState.timerInterval);
                    appState.timerRunning = false;
                    alert('Timer complete!');
                }
            }, 1000);
        }
    }
}

function pauseTimer() {
    if (appState.timerRunning) {
        clearInterval(appState.timerInterval);
        appState.timerRunning = false;
    }
}

function resetTimer() {
    clearInterval(appState.timerInterval);
    appState.timerRunning = false;
    appState.timerSeconds = 0;
    elements.timerHours.value = 0;
    elements.timerMinutes.value = 0;
    elements.timerSeconds.value = 0;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const hours = Math.floor(appState.timerSeconds / 3600);
    const minutes = Math.floor((appState.timerSeconds % 3600) / 60);
    const seconds = appState.timerSeconds % 60;
    
    elements.timerValue.textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// =====================================================
// UNIT CONVERTER
// =====================================================
function initConverter() {
    const conversionTypes = {
        volume: [
            { name: 'Milliliters', value: 'ml' },
            { name: 'Liters', value: 'L' },
            { name: 'Teaspoons', value: 'tsp' },
            { name: 'Tablespoons', value: 'tbsp' },
            { name: 'Cups', value: 'cup' },
            { name: 'Fluid Ounces', value: 'fl oz' }
        ],
        weight: [
            { name: 'Grams', value: 'g' },
            { name: 'Kilograms', value: 'kg' },
            { name: 'Ounces', value: 'oz' },
            { name: 'Pounds', value: 'lb' }
        ],
        temperature: [
            { name: 'Celsius', value: 'C' },
            { name: 'Fahrenheit', value: 'F' }
        ]
    };

    let currentType = 'volume';

    // Initialize
    populateConverterOptions('volume');

    // Type buttons
    elements.converterTypeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.converterTypeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.dataset.type;
            populateConverterOptions(currentType);
        });
    });

    // Swap button
    elements.swapUnits.addEventListener('click', () => {
        const temp = elements.converterFrom.value;
        elements.converterFrom.value = elements.converterTo.value;
        elements.converterTo.value = temp;
        convertUnit();
    });

    // Input
    elements.converterInput.addEventListener('input', convertUnit);
    elements.converterFrom.addEventListener('change', convertUnit);
    elements.converterTo.addEventListener('change', convertUnit);

    // Open modal
    elements.unitConverter.addEventListener('click', () => {
        elements.converterModal.classList.add('active');
    });

    elements.converterClose.addEventListener('click', () => {
        elements.converterModal.classList.remove('active');
    });

    elements.converterModal.querySelector('.modal-overlay').addEventListener('click', () => {
        elements.converterModal.classList.remove('active');
    });

    function populateConverterOptions(type) {
        const options = conversionTypes[type];
        
        elements.converterFrom.innerHTML = options.map(opt => 
            `<option value="${opt.value}">${opt.name}</option>`
        ).join('');
        
        elements.converterTo.innerHTML = options.map(opt => 
            `<option value="${opt.value}">${opt.name}</option>`
        ).join('');
        
        // Set defaults
        if (type === 'volume') {
            elements.converterFrom.value = 'cup';
            elements.converterTo.value = 'ml';
        } else if (type === 'weight') {
            elements.converterFrom.value = 'lb';
            elements.converterTo.value = 'g';
        } else {
            elements.converterFrom.value = 'F';
            elements.converterTo.value = 'C';
        }
    }

    function convertUnit() {
        const value = parseFloat(elements.converterInput.value);
        const from = elements.converterFrom.value;
        const to = elements.converterTo.value;
        
        if (isNaN(value)) {
            elements.converterOutput.value = '';
            return;
        }

        let result;

        if (currentType === 'volume') {
            // Convert to ml first
            const toMl = {
                'ml': 1,
                'L': 1000,
                'tsp': 4.92892,
                'tbsp': 14.7868,
                'cup': 236.588,
                'fl oz': 29.5735
            };
            result = (value * toMl[from]) / toMl[to];
        } else if (currentType === 'weight') {
            // Convert to grams first
            const toG = {
                'g': 1,
                'kg': 1000,
                'oz': 28.3495,
                'lb': 453.592
            };
            result = (value * toG[from]) / toG[to];
        } else {
            // Temperature
            if (from === 'C' && to === 'F') {
                result = (value * 9/5) + 32;
            } else if (from === 'F' && to === 'C') {
                result = (value - 32) * 5/9;
            } else {
                result = value;
            }
        }

        elements.converterOutput.value = Math.round(result * 100) / 100;
    }
}

// =====================================================
// COOKING TOOLS
// =====================================================
function initCookingTools() {
    // Placeholder functions for future tools
    elements.nutritionCalculator.addEventListener('click', () => {
        alert('Nutrition Calculator coming soon! Track your daily nutrition intake.');
    });

    elements.shoppingList.addEventListener('click', () => {
        alert('Shopping List feature coming soon! Create lists from your favorite recipes.');
    });
}

// =====================================================
// BACK TO TOP
// =====================================================
function initBackToTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            elements.backToTop.classList.add('visible');
        } else {
            elements.backToTop.classList.remove('visible');
        }
    });

    elements.backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// =====================================================
// NEWSLETTER
// =====================================================
function initNewsletter() {
    elements.newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = elements.newsletterForm.querySelector('input').value;
        
        if (email) {
            alert(`Thank you for subscribing with ${email}! You'll receive our latest recipes soon.`);
            elements.newsletterForm.reset();
        }
    });
}

// =====================================================
// CATEGORIES
// =====================================================
function initCategories() {
    // Category pills
    elements.categoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const category = pill.dataset.category;
            filterByCategory(category);
        });
    });

    // Category cards
    elements.categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const cuisine = card.dataset.cuisine;
            elements.cuisineFilter.value = cuisine;
            elements.searchOverlay.classList.add('active');
            performSearch();
            document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function filterByCategory(category) {
    // Map category to cuisine or type
    const categoryMap = {
        breakfast: ['american', 'french'],
        lunch: ['american', 'mexican', 'chinese', 'thai'],
        dinner: ['italian', 'indian', 'japanese', 'mediterranean'],
        desserts: ['french', 'italian', 'american'],
        vegetarian: ['indian', 'mediterranean', 'thai'],
        quick: ['chinese', 'thai', 'american']
    };
    
    const cuisines = categoryMap[category] || [];
    
    if (cuisines.length > 0) {
        // Show recipes that match
        appState.filteredRecipes = recipes.filter(r => cuisines.includes(r.cuisine));
    } else {
        appState.filteredRecipes = [...recipes];
    }
    
    displayRecipes();
    updateRecipeCount();
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
}

// =====================================================
// COUNTER ANIMATION
// =====================================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.dataset.count);
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// =====================================================
// UTILITY FUNCTIONS
// =====================================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}
