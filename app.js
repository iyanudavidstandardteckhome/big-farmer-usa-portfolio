const productGroups = [
  {
    category: "Leafy greens",
    nutrition: "Leafy greens can contribute folate, vitamin K and fiber; levels differ by crop and serving.",
    uses: ["Salads, soups and quick sautés", "Grain bowls, wraps and blended sauces", "Warm sides, stir-fries and fresh mixes"],
    products: "Spinach|Kale|Swiss chard|Collard greens|Mustard greens|Turnip greens|Beet greens|Arugula|Romaine lettuce|Butter lettuce|Red leaf lettuce|Green leaf lettuce|Iceberg lettuce|Escarole|Endive|Radicchio|Bok choy|Tatsoi|Mizuna|Watercress|Sorrel|Malabar spinach|Amaranth greens|Purslane|Water spinach|Dandelion greens"
  },
  {
    category: "Roots & bulbs",
    nutrition: "Root crops contribute carbohydrates and fiber; potassium is present in several varieties.",
    uses: ["Roasting, mash and hearty soups", "Pickling, slaws and fresh salads", "Stocks, sauces and slow-cooked dishes"],
    products: "Carrot|Beetroot|Radish|Daikon|Turnip|Rutabaga|Parsnip|Celeriac|Sweet potato|Potato|Purple potato|Yam|Cassava|Taro|Onion|Red onion|Shallot|Garlic|Leek|Fennel bulb|Ginger|Turmeric|Jicama|Horseradish|Jerusalem artichoke|Purple yam"
  },
  {
    category: "Brassicas",
    nutrition: "Many brassicas provide fiber and vitamin C; nutrient levels vary and can change with cooking.",
    uses: ["Roasting, slaws and fresh salads", "Steaming, stir-fries and side dishes", "Fermenting, braising and soups"],
    products: "Broccoli|Cauliflower|Red cabbage|Green cabbage|Savoy cabbage|Brussels sprouts|Kohlrabi|Napa cabbage|Romanesco|Broccolini|Choy sum|Kalettes|Purple cauliflower|Broccoli rabe|Mustard cabbage"
  },
  {
    category: "Fruiting vegetables",
    nutrition: "These crops provide water and a mix of micronutrients; exact profiles differ by crop and ripeness.",
    uses: ["Grilling, roasting and pasta sauces", "Fresh salads, salsas and sandwiches", "Stuffing, pickling and quick sautés"],
    products: "Tomato|Cherry tomato|Heirloom tomato|Tomatillo|Eggplant|Mini eggplant|Bell pepper|Poblano pepper|Jalapeño|Serrano pepper|Habanero pepper|Okra|Cucumber|Persian cucumber|Pickling cucumber|Shishito pepper|Anaheim pepper|Cherry pepper|Green papaya|Chayote|Bitter melon"
  },
  {
    category: "Squash & gourds",
    nutrition: "Squash contributes carbohydrate and fiber; orange-fleshed varieties are often sources of carotenoids.",
    uses: ["Roasting, soups and oven-baked sides", "Grilling, stuffing and savory tarts", "Steaming, curries and slow braises"],
    products: "Zucchini|Yellow summer squash|Butternut squash|Acorn squash|Delicata squash|Spaghetti squash|Kabocha squash|Hubbard squash|Pumpkin|Pattypan squash|Bottle gourd|Luffa gourd|Ridge gourd|Winter melon|Red kuri squash"
  },
  {
    category: "Legumes & pulses",
    nutrition: "Pulses are valued for plant protein and fiber and can also contribute folate and minerals.",
    uses: ["Soups, stews and slow-cooked dishes", "Salads, dips and grain bowls", "Curries, spreads and plant-forward mains"],
    products: "Green beans|Snow peas|Sugar snap peas|Edamame|Chickpeas|Black beans|Pinto beans|Kidney beans|Navy beans|Cannellini beans|Green lentils|Red lentils|Black lentils|Split peas|Mung beans|Fava beans|Cranberry beans|Cowpeas|Pigeon peas|Yellow peas|Lima beans|Bambara groundnuts"
  },
  {
    category: "Fruit",
    nutrition: "Whole fruit provides carbohydrate and varied micronutrients; many varieties are sources of fiber.",
    uses: ["Fresh eating, fruit bowls and salads", "Baking, preserves and breakfast dishes", "Juices, sauces and sweet-savoury pairings"],
    products: "Apple|Pear|Asian pear|Quince|Peach|Nectarine|Apricot|Plum|Cherry|Strawberry|Blueberry|Raspberry|Blackberry|Cranberry|Gooseberry|Red currant|Elderberry|Green grape|Red grape|Watermelon|Cantaloupe|Honeydew melon|Mango|Papaya|Pineapple|Banana|Plantain|Orange|Blood orange|Mandarin|Lemon|Lime|Grapefruit|Avocado|Pomegranate|Kiwi|Passion fruit|Guava|Dragon fruit|Persimmon|Fig|Jackfruit|Soursop|Star fruit"
  },
  {
    category: "Grains",
    nutrition: "Whole and minimally refined grains provide energy; whole-grain choices can contribute fiber and B vitamins.",
    uses: ["Porridge, pilafs and grain bowls", "Flour, breads and baked goods", "Side dishes, salads and hearty soups"],
    products: "Field corn|Wheat|Durum wheat|Oats|Barley|Rye|Buckwheat|Millet|Sorghum|Quinoa|Amaranth grain|Brown rice|Wild rice|Teff|Spelt|Triticale|Black rice"
  },
  {
    category: "Herbs",
    nutrition: "Herbs add aroma and flavor in small quantities; their nutritional contribution depends on serving size.",
    uses: ["Fresh finishing, dressings and sauces", "Marinades, infusions and herb oils", "Soups, roasts and seasoning blends"],
    products: "Basil|Cilantro|Parsley|Dill|Mint|Rosemary|Thyme|Oregano|Sage|Chives|Tarragon|Lemongrass|Bay leaves|Marjoram|Shiso"
  },
  {
    category: "Nuts & seeds",
    nutrition: "Nuts and seeds can contribute unsaturated fats, protein and fiber; profiles differ by species.",
    uses: ["Snacking, toppings and breakfast bowls", "Baking, sauces and seed butters", "Salads, granola and blended drinks"],
    products: "Almonds|Walnuts|Pecans|Hazelnuts|Pistachios|Sunflower seeds|Pumpkin seeds|Chia seeds|Flaxseed|Sesame seeds|Brazil nuts"
  }
];

const translations = {
  en: {
    gateEyebrow: "BUYER ACCESS · PORTFOLIO DEMO",
    gateTitle: "A better market<br><em>starts with a conversation.</em>",
    gateIntro: "Share a few business details to request access to the Big Farmer USA demo. If you consent, the details are sent to our private lead database so we can manage access and respond to your request.",
    gateStoryNote: "Farm to market, with care.",
    gateFormEyebrow: "A QUICK INTRODUCTION",
    gateFormTitle: "Tell us a little about you.",
    gateName: "Full name", gateCompany: "Company", gateEmail: "Work email", gateCountry: "Country or region",
    gateVisitorType: "How will you use this website?", gateSelectVisitor: "Select one", gateBuyer: "Buyer",
    gateGrower: "Grower or supplier", gateCareers: "Careers or farm work",
    gateConsent: "I consent to Big Farmer USA storing these details to provide demo access and respond to my request. They will be deleted after 12 months. See the",
    gatePrivacyLink: "privacy notice", gateButton: "Continue to the website",
    gatePrivacy: "Your details are sent only after consent and are not saved in this browser. The form must be configured before it can accept entries. This browser-only gate can be bypassed and does not protect the static website content. Do not enter sensitive information.",
    gateSubmitting: "Sending your details…",
    gateSuccess: "Your details were saved. Opening the website…",
    gateSavedNotRemembered: "Your details were saved, but this browser could not remember your access. The form may appear again after you refresh.",
    gateStorageUnavailable: "This browser blocks saved access, so the form may appear again after you refresh.",
    storageNotConfigured: "Lead storage is not configured yet. Please try again later.",
    submitFailed: "We could not save your details. Check your connection and try again.",
    buyerName: "Your name", buyerCompany: "Company", buyerEmail: "Work email",
    buyerDestination: "Destination", buyerRequirements: "What are you sourcing?",
    buyerConsent: "I consent to storing this inquiry so Big Farmer USA can respond. It will be deleted after 12 months. See the",
    formSubmitting: "Sending your inquiry…", formSuccess: "Your inquiry was saved. We’ll be in touch.",
    formError: "We could not send your inquiry. Check your connection and try again.",
    topline: "Farm to market, with care", navApproach: "About", navFarmLife: "Farm life", navPeople: "Our people",
    navHarvests: "Harvests", navRegions: "Growing regions", navCatalog: "Products",
    navBuyers: "For buyers", requestQuote: "Request a quote", toolsKicker: "06 / BUYER TOOLS",
    toolsKickerRight: "PRACTICAL HELP, CLEAR LIMITS", toolsEyebrow: "Good information travels well",
    toolsTitle: "A little help<br><em>for the next step.</em>",
    toolsIntro: "Explore safe handling basics, ask the demo assistant a question, or look for a crop beyond this illustrative catalog. This prototype does not process payments or confirm supply.",
    assistantCardTitle: "A helpful first answer.",
    assistantCardCopy: "Ask about products, building a buyer brief, or basic food storage. The assistant is a local demo, not a live agent or food-safety authority.",
    openAssistant: "Open the farm assistant", freshTitle: "Keep produce fresh.",
    freshCopy: "Rinse fruits and vegetables under clean running water before preparing or eating. Do not use soap or household cleaners. Keep produce separate from raw meat and its juices.",
    fdaGuide: "FDA produce safety guide ↗", preserveTitle: "Preserve with tested methods.",
    preserveCopy: "For home canning, use current, tested recipes and the equipment and process specified. Do not improvise processing times or use an untested method for shelf-stable foods.",
    preserveGuide: "National Center for Home Food Preservation ↗", freezeTitle: "Freeze for longer storage.",
    freezeCopy: "Freezing can preserve food quality, but preparation varies by crop. Check a trusted crop-specific guide for washing, cutting, blanching and packaging instructions.",
    freezeGuide: "USDA/NCHFP freezing guidance ↗",
    toolsDisclaimer: "General educational information only. Follow current local food-safety guidance and the instructions for your specific food and equipment.",
    languageNote: "The language selector translates core navigation, catalog controls, assistant replies, buyer tools, tour cards, portal preview and membership section. Detailed farm-operation, career and product information remains in English in this demo.",
    navFarmInputs: "Farm inputs", navCheckout: "Demo checkout",
    catalogCartCount: "products selected", checkoutRemove: "Remove",
    catalogIntro: "{listings} illustrative demo listings across {crops} crop names and five sample pack sizes. Compare regular and 10% demo-sale prices in USD/kg. Products, pack formats, stock and prices are not verified offers.",
    demoPriceLabel: "REGULAR PRICE", demoSaleLabel: "DEMO SALE · 10% OFF", demoPriceUnit: "/ kg",
    demoPackLabel: "SAMPLE PACK · {kg} KG",
    demoPriceNote: "Illustrative USD/kg only. The 10% sample sale and pack formats are not offers; stock, delivery and taxes are not confirmed.",
    reviewDemoCart: "Review demo cart ↗", checkoutEyebrow: "A SAMPLE BUYER FLOW",
    checkoutTitle: "Review your<br><em>demo cart.</em>",
    checkoutIntro: "Change quantities, check the illustrative subtotal, and try the demo checkout. No order is placed and no payment details are requested.",
    checkoutEmptyTitle: "Your demo cart is empty.",
    checkoutEmptyCopy: "Choose products from the catalog to see them here.",
    checkoutProduct: "Product", checkoutQuantity: "Number of packs", checkoutLineTotal: "Line total",
    checkoutSubtotal: "Demo sale subtotal", checkoutCouponLabel: "5% demo coupon",
    checkoutGrandTotal: "Demo total after coupon", checkoutButton: "Complete demo checkout",
    checkoutComplete: "Demo checkout summary. List value {listTotal}; 10% demo-sale subtotal {saleSubtotal}; coupon discount {couponDiscount}; demo total {total}. No real order or payment was made.",
    couponActive: "Active demo coupon {code} will apply once. Expires {date}.",
    couponNone: "Each demo checkout earns one 5% coupon for your next demo checkout.",
    couponEarned: "Your new demo coupon is {code}; valid until {date}. It is ready for your next demo checkout.",
    couponStorageWarning: "Coupon storage is unavailable, so this demo coupon may not persist after refresh.",
    couponTerms: "The coupon is simulated, applies once to the next demo cart, expires after 30 days, cannot be stacked, and has no cash value. No purchase or payment is made.",
    checkoutEmptyMessage: "Add at least one product before trying the demo checkout.",
    checkoutDisclaimer: "Demo only. Prices are illustrative, not offers. No inventory is checked, no delivery or tax is calculated, and no order, payment or booking is made.",
    catalogFlowMessage: "Thanks, {name}—your inquiry was recorded. Browse more than 1,000 illustrative listings below and try the demo cart.",
    gateProductsWelcome: "Welcome, {name}! Explore over 1,000 illustrative listings, compare regular and demo sale prices, and try the sample cart.",
    cartCount: "products in demo cart", cartEmpty: "Choose products from the catalog to add them to your demo cart.",
    clearCart: "Clear", addToCart: "Add to demo cart +", inCart: "In demo cart ✓",
    prepareBrief: "Prepare my buyer brief", assistantLauncher: "Ask the farm assistant",
    assistantTitle: "Field guide assistant", assistantStatus: "No-cost website helper · available across this page",
    assistantGreeting: "Hi, I’m your farm guide. I can find a product and its sample sale price, compare pack sizes, build a demo cart, or take you to a page. What would help?",
    quickStorage: "Storage tips", quickCatalog: "Browse sample deals", quickCart: "Review my cart", quickInputs: "Farm inputs",
    assistantInputLabel: "Ask a question", inputPlaceholder: "Try “price spinach”, “add spinach 5 kg pack”, or “open farm inputs”…",
    send: "Send", assistantDisclaimer: "Friendly, scripted website guide—not live AI. It can search listings, compare sample prices, manage the demo cart and navigate the site. No stock, orders, payments, coupons with cash value, or agronomic advice are provided.",
    searchPlaceholder: "Search a crop, fruit or herb…", searchLabel: "Search farm products",
    filterLabel: "Filter by category", categoryPillsLabel: "Filter products by category",
    sortLabel: "Sort listings by price", sortLow: "Lowest demo price first", sortHigh: "Highest demo price first", sortRegularLow: "Lowest regular price first",
    countProducts: "products", countProduct: "product", countListings: "sample listings", showMoreListings: "Show more listings", inKitchen: "In the kitchen",
    navMembership: "Membership", navExperience: "Farm tour", navOperations: "Operations", navNetwork: "Growers & careers",
    membershipKicker: "BUYER PROGRAM CONCEPT", membershipKickerRight: "MEMBERSHIP IS NOT SHARE OWNERSHIP",
    membershipEyebrow: "A closer kind of partnership",
    membershipTitle: "Grow with us.<br><em>Shape what comes next.</em>",
    membershipIntro: "A proposed program for eligible wholesale buyers, with a separate place to learn about future ownership plans. The program and any ownership structure require formal terms before launch.",
    memberLabel: "01 / BUYER MEMBERSHIP · PROPOSED", memberTitle: "A better way to buy together.",
    memberCopy: "Membership is intended for eligible wholesale buyers. Eligibility checks, membership terms and launch timing have not yet been set.",
    memberDiscount: "proposed discount on all goods", freeDelivery: "FREE", memberDelivery: "proposed delivery benefit",
    memberTerms: "These are proposed demo benefits only. No discount or free delivery is currently available. Final prices, eligible goods, delivery destinations and conditions must be confirmed in written terms.",
    memberCta: "Enquire about future membership",
    shareholderLabel: "02 / OWNERSHIP · INFORMATION ONLY",
    shareholderTitle: "Ownership is a different conversation.",
    shareholderCopy: "A member is not automatically a shareholder. This demo does not offer or issue shares, solicit investments, or promise dividends, voting rights or returns.",
    shareholderNote: "Any future shareholder opportunity would need a verified company structure, formal documents, eligibility rules and jurisdiction-specific legal review.",
    shareholderCta: "Ask about future ownership plans ↗",
    membershipDisclaimer: "Portfolio concept only: the membership program is not active, the proposed 40% discount and free delivery are not available, and no shares are offered or issued. Do not send money or treat this page as an investment offer.",
    experienceKicker: "EXPLORE THE FARM CONCEPT", experienceKickerRight: "GALLERY · REGIONS · BUYER ACCESS",
    experienceEyebrow: "Take the route that suits you",
    experienceTitle: "Take a closer<br><em>look around.</em>",
    experienceIntro: "Explore the farm story at your own pace, browse the growing regions, preview a future buyer portal or request a guided virtual sourcing conversation.",
    selfTourLabel: "01 / SELF-GUIDED TOUR", selfTourTitle: "Walk through the farm story.",
    selfTourCopy: "Visit the field, machinery, worker and farmhouse gallery, then continue to harvests and the product catalog. The imagery is illustrative, not proof of a specific farm.",
    selfTourCta: "Start the digital tour ↗", harvestTourCta: "Continue to harvests ↓",
    regionsTourLabel: "02 / GROWING REGIONS", regionsTourTitle: "Explore the wider landscape.",
    regionsTourCopy: "See the representative markets in this portfolio concept, from the United States and Europe to Africa. No farm addresses or current sourcing origins are verified here.",
    regionsTourCta: "Explore regions ↗",
    portalLabel: "03 / BUYER & GROWER PORTAL", portalTitle: "A portal concept, not a login.",
    portalCopy: "A future secure space could bring buyer briefs, order documents and shipment updates together. No accounts, live orders or tracking are available in this demo.",
    portalBriefs: "Buyer briefs", portalOrders: "Order documents", portalShipments: "Shipment updates",
    planned: "Planned", portalCta: "Ask about future portal access ↗",
    guidedLabel: "04 / GUIDED WALKTHROUGH", guidedTitle: "Talk through a sourcing brief.",
    guidedCopy: "Request a guided virtual conversation about products, growing regions and trade requirements. A physical farm visit is not offered or confirmed by this demo.",
    guidedCta: "Request a guided virtual tour",
    experienceDisclaimer: "The tour request opens WhatsApp with a draft message; sending it requests a conversation, not a confirmed appointment. Confirm any real location, schedule and availability directly.",
    replyStorage: "For fresh produce, rinse under clean running water before eating or preparing; do not use soap. Refrigerate perishables promptly and keep them separate from raw meat. Storage needs vary by crop. See the FDA produce safety guide.",
    replyCart: "The demo cart is for trying the sample checkout. Use “add [product] to cart,” “remove [product] from cart,” or ask me to open checkout. It does not place an order or take payment.",
    replyNoStock: "I can’t check stock or confirm availability in this demo. You can search external marketplaces for this item below; results are not verified and these are not affiliate links.",
    replyFound: "I found {name} in the illustrative catalog. This does not confirm that it is currently available.",
    assistantOpenProducts: "Here’s the product catalog. Search by crop or browse categories and sample pack sizes.",
    assistantOpenCheckout: "Here’s your demo cart. You can adjust pack quantities and review any active demo coupon.",
    assistantShowingProduct: "I found {count} sample listings for {name}, with regular and 10% demo-sale prices.",
    assistantShowingCategory: "Here are the {name} listings. You can compare regular prices, sale prices and pack sizes.",
    assistantAddedProduct: "I added {quantity} × {name} to your demo cart at {price}/kg, with a {kg} kg sample pack. You can adjust the pack count in checkout.",
    assistantQuantityLimit: "Please choose 1–1,000 sample packs per listing. I haven’t changed your cart.",
    assistantClearedCart: "Cleared the demo cart.",
    assistantCannotFind: "I couldn’t find that crop in this sample catalog. Try a shorter name or browse the listings; if you need a sourcing conversation, you can prepare a buyer brief.",
    assistantNotInCart: "{name} isn’t currently in your demo cart.",
    assistantHelp: "I can find crops and prices, compare pack sizes, add or remove products, clear or review your cart, show sample sale listings, and open pages such as Farm Inputs, Regions or Contact. Try “price spinach,” “add spinach 5 kg pack,” “show fruit,” or “open farm inputs.” All prices and coupons are demo examples.",
    assistantRouteReply: "Absolutely — here’s the {destination} page.",
    assistantViewCatalog: "Browse matching listings ↗", assistantViewCart: "Review my demo cart ↗",
    assistantViewFarmInputs: "Open the farm-inputs guide ↗", assistantViewBuyerBrief: "Prepare a buyer brief ↗",
    assistantViewTour: "Explore the farm tour ↗", assistantViewRegions: "Explore growing regions ↗",
    assistantViewTeam: "Meet the team ↗", assistantViewOperations: "See farm operations ↗",
    assistantViewHarvests: "Explore the harvests ↗", assistantViewFarmLife: "Explore farm life ↗",
    assistantViewOpportunities: "Explore grower and career opportunities ↗", assistantViewPrivacy: "Read the privacy notice ↗",
    assistantViewPortal: "Preview the buyer portal ↗", assistantViewHome: "Go to the home page ↗",
    assistantViewMembership: "View buyer-program information ↗", assistantViewAbout: "Read about the concept ↗",
    assistantDestInputs: "Farm Inputs", assistantDestBrief: "buyer inquiry form", assistantDestTour: "farm tour",
    assistantDestTeam: "farm team", assistantDestRegions: "growing regions", assistantDestOperations: "farm operations",
    assistantDestHarvests: "harvests", assistantDestFarmLife: "farm land and machinery",
    assistantDestOpportunities: "grower and career information", assistantDestPrivacy: "privacy notice",
    assistantDestPortal: "buyer portal preview", assistantDestHome: "home page",
    assistantDestMembership: "buyer-program information", assistantDestAbout: "about section",
    assistantAddSuggested: "Add larger pack",
    assistantPriceReply: "{name} · {kg} kg sample pack: regular {list}/kg; demo sale {sale}/kg (10% off). Approximate pack prices: {listPack} regular and {salePack} demo sale. These are sample prices, not offers.",
    assistantProductInfo: "General food note: {nutrition} A common kitchen use is {use}.",
    assistantAvailabilityReply: "I can show the sample listing for {name}, but this demo has no live stock feed, so I can’t confirm availability.",
    assistantUpsellReply: "If a larger pack suits your order, the {kg} kg option has a lower illustrative price per kg ({price}/kg). Compare options before adding anything.",
    assistantCouponReply: "Your demo coupon status: {status}. Coupons are simulated, browser-only and have no cash value.",
    assistantDealsReply: "I’ve filtered the catalog to sample sale listings. Every listed sale price is an illustrative 10% reduction from its sample regular price.",
    replyFallback: "I can help with products in the catalog, basic storage guidance, or how the demo cart works. If the item is missing, try an external search below. I don’t verify third-party sellers.",
    externalSearch: "Search external marketplaces (not an affiliate link) ↗",
    categoryLeafy: "Leafy greens", categoryRoots: "Roots & bulbs", categoryBrassicas: "Brassicas",
    categoryFruiting: "Fruiting vegetables", categorySquash: "Squash & gourds",
    categoryLegumes: "Legumes & pulses", categoryFruit: "Fruit", categoryGrains: "Grains",
    categoryHerbs: "Herbs", categoryNuts: "Nuts & seeds"
  },
  fr: {
    gateEyebrow: "ACCÈS ACHETEURS · DÉMO DE PORTFOLIO",
    gateTitle: "Un meilleur marché<br><em>commence par un échange.</em>",
    gateIntro: "Indiquez quelques informations professionnelles pour demander l’accès à la démo Big Farmer USA. Avec votre consentement, elles seront envoyées à notre base privée afin de gérer l’accès et de répondre à votre demande.",
    gateStoryNote: "De la ferme au marché, avec soin.",
    gateFormEyebrow: "QUELQUES INFORMATIONS",
    gateFormTitle: "Parlez-nous un peu de vous.",
    gateName: "Nom complet", gateCompany: "Entreprise", gateEmail: "E-mail professionnel", gateCountry: "Pays ou région",
    gateVisitorType: "Comment utiliserez-vous ce site ?", gateSelectVisitor: "Sélectionner", gateBuyer: "Acheteur",
    gateGrower: "Producteur ou fournisseur", gateCareers: "Emploi ou travail agricole",
    gateConsent: "J’accepte que Big Farmer USA conserve ces informations pour m’accorder l’accès à la démo et répondre à ma demande. Elles seront supprimées après 12 mois. Voir la",
    gatePrivacyLink: "notice de confidentialité", gateButton: "Accéder au site",
    gatePrivacy: "Vos informations ne sont envoyées qu’après votre consentement et ne sont pas enregistrées dans ce navigateur. Le formulaire doit être configuré avant de recevoir des réponses. Cette barrière côté navigateur peut être contournée et ne protège pas le contenu statique. Ne saisissez pas d’informations sensibles.",
    gateSubmitting: "Envoi de vos informations…",
    gateSuccess: "Vos informations ont été enregistrées. Ouverture du site…",
    gateSavedNotRemembered: "Vos informations ont été enregistrées, mais ce navigateur n’a pas pu mémoriser votre accès. Le formulaire pourra réapparaître après actualisation.",
    gateStorageUnavailable: "Ce navigateur bloque la mémorisation de l’accès ; le formulaire pourra réapparaître après actualisation.",
    storageNotConfigured: "Le stockage des demandes n’est pas encore configuré. Veuillez réessayer plus tard.",
    submitFailed: "Impossible d’enregistrer vos informations. Vérifiez votre connexion et réessayez.",
    buyerName: "Votre nom", buyerCompany: "Entreprise", buyerEmail: "E-mail professionnel",
    buyerDestination: "Destination", buyerRequirements: "Que recherchez-vous ?",
    buyerConsent: "J’accepte la conservation de cette demande afin que Big Farmer USA puisse me répondre. Elle sera supprimée après 12 mois. Voir la",
    formSubmitting: "Envoi de votre demande…", formSuccess: "Votre demande a été enregistrée. Nous vous contacterons.",
    formError: "Impossible d’envoyer votre demande. Vérifiez votre connexion et réessayez.",
    topline: "De la ferme au marché, avec soin", navApproach: "À propos", navFarmLife: "La vie à la ferme", navPeople: "Notre équipe",
    navHarvests: "Récoltes", navRegions: "Régions agricoles", navCatalog: "Produits",
    navBuyers: "Pour les acheteurs", requestQuote: "Demander un devis", toolsKicker: "06 / OUTILS ACHETEURS",
    toolsKickerRight: "AIDE PRATIQUE, LIMITES CLAIRES", toolsEyebrow: "Les bonnes informations voyagent bien",
    toolsTitle: "Un peu d’aide<br><em>pour la suite.</em>",
    toolsIntro: "Découvrez les bases d’une manipulation sûre, posez une question à l’assistant de démonstration ou cherchez un produit absent de ce catalogue indicatif. Ce prototype ne traite pas les paiements et ne confirme pas les disponibilités.",
    assistantCardTitle: "Une première réponse utile.",
    assistantCardCopy: "Posez une question sur les produits, la préparation d’un brief acheteur ou la conservation des aliments. Cet assistant est une démonstration locale, pas un agent en direct ni une autorité en sécurité alimentaire.",
    openAssistant: "Ouvrir l’assistant agricole", freshTitle: "Garder les produits frais.",
    freshCopy: "Rincez les fruits et légumes à l’eau courante propre avant de les préparer ou de les manger. N’utilisez ni savon ni nettoyant ménager. Séparez les produits des viandes crues et de leur jus.",
    fdaGuide: "Guide FDA sur la sécurité des fruits et légumes ↗", preserveTitle: "Conserver avec des méthodes testées.",
    preserveCopy: "Pour les conserves maison, suivez des recettes actuelles et testées ainsi que l’équipement et le procédé indiqués. N’improvisez pas les durées de traitement et n’utilisez pas de méthode non testée pour les conserves à température ambiante.",
    preserveGuide: "Centre national américain de conservation à domicile ↗", freezeTitle: "Congeler pour conserver plus longtemps.",
    freezeCopy: "La congélation peut préserver la qualité des aliments, mais la préparation dépend du produit. Consultez un guide fiable et spécifique pour le lavage, la découpe, le blanchiment et l’emballage.",
    freezeGuide: "Conseils USDA/NCHFP sur la congélation ↗",
    toolsDisclaimer: "Informations générales à visée éducative uniquement. Suivez les recommandations locales actuelles de sécurité alimentaire et les consignes adaptées à l’aliment et à l’équipement concernés.",
    languageNote: "Le sélecteur traduit la navigation principale, le catalogue, les réponses de l’assistant, les outils acheteurs, les visites, l’aperçu du portail et l’adhésion. Les informations détaillées sur les opérations agricoles, les carrières et les produits restent en anglais dans cette démonstration.",
    navFarmInputs: "Intrants agricoles", navCheckout: "Paiement démo",
    catalogCartCount: "produits sélectionnés", checkoutRemove: "Retirer",
    catalogIntro: "{listings} annonces démo indicatives pour {crops} cultures et cinq formats de colis fictifs. Comparez les prix réguliers et les prix démo réduits de 10 % en USD/kg. Produits, formats, stock et prix ne sont pas des offres vérifiées.",
    demoPriceLabel: "PRIX RÉGULIER", demoSaleLabel: "PROMO DÉMO · −10 %", demoPriceUnit: "/ kg",
    demoPackLabel: "COLIS DÉMO · {kg} KG",
    demoPriceNote: "Prix indicatifs en USD/kg uniquement. La promotion de 10 % et les formats sont fictifs ; stock, livraison et taxes ne sont pas confirmés.",
    reviewDemoCart: "Voir le panier démo ↗", checkoutEyebrow: "PARCOURS ACHETEUR EXEMPLE",
    checkoutTitle: "Vérifiez votre<br><em>panier démo.</em>",
    checkoutIntro: "Modifiez les quantités, consultez le sous-total indicatif et essayez le paiement démo. Aucune commande ni donnée de paiement n’est effectuée.",
    checkoutEmptyTitle: "Votre panier démo est vide.",
    checkoutEmptyCopy: "Choisissez des produits dans le catalogue pour les voir ici.",
    checkoutProduct: "Produit", checkoutQuantity: "Nombre de colis", checkoutLineTotal: "Total de la ligne",
    checkoutSubtotal: "Sous-total démo après réduction", checkoutCouponLabel: "Coupon démo de 5 %",
    checkoutGrandTotal: "Total démo après coupon", checkoutButton: "Terminer le paiement démo",
    checkoutComplete: "Récapitulatif du panier démo. Valeur régulière {listTotal} ; sous-total après promo démo de 10 % {saleSubtotal} ; remise coupon {couponDiscount} ; total démo {total}. Aucune commande ni aucun paiement réel.",
    couponActive: "Coupon démo actif {code}, appliqué une fois. Expire le {date}.",
    couponNone: "Chaque paiement démo crée un coupon de 5 % pour le prochain paiement démo.",
    couponEarned: "Votre nouveau coupon démo est {code}, valable jusqu’au {date}. Il est prêt pour votre prochain panier démo.",
    couponStorageWarning: "Le stockage des coupons est indisponible ; ce coupon démo risque de ne pas survivre à l’actualisation.",
    couponTerms: "Coupon simulé, appliqué une fois au prochain panier démo, valable 30 jours, non cumulable et sans valeur monétaire. Aucun achat ni paiement réel.",
    checkoutEmptyMessage: "Ajoutez au moins un produit pour essayer le paiement démo.",
    checkoutDisclaimer: "Démo uniquement. Les prix sont indicatifs et ne constituent pas une offre. Le stock, la livraison et les taxes ne sont pas vérifiés ou calculés. Aucune commande ni paiement n’est effectué.",
    catalogFlowMessage: "Merci, {name} : votre demande a été enregistrée. Découvrez plus de 1 000 annonces indicatives et essayez le panier démo.",
    gateProductsWelcome: "Bienvenue, {name} ! Découvrez plus de 1 000 annonces indicatives, comparez les prix réguliers et les promotions démo, puis essayez le panier.",
    cartCount: "produits dans le panier démo", cartEmpty: "Choisissez des produits du catalogue pour les ajouter au panier démo.",
    clearCart: "Vider", addToCart: "Ajouter au panier démo +", inCart: "Dans le panier démo ✓",
    prepareBrief: "Préparer mon brief acheteur", assistantLauncher: "Demander à l’assistant agricole",
    assistantTitle: "Assistant guide des champs", assistantStatus: "Assistant gratuit du site · disponible sur cette page",
    assistantGreeting: "Bonjour, je suis votre guide agricole. Je peux trouver un produit et son prix démo, comparer les formats, préparer un panier ou vous conduire à une page. Que vous faut-il ?",
    quickStorage: "Conservation", quickCatalog: "Voir les promos démo", quickCart: "Voir mon panier", quickInputs: "Intrants agricoles",
    assistantInputLabel: "Poser une question", inputPlaceholder: "Essayez « prix épinard », « ajouter colis 5 kg épinards » ou « intrants agricoles »…",
    send: "Envoyer", assistantDisclaimer: "Guide convivial et scripté, pas une IA en direct. Il recherche les annonces, compare les prix démo, gère le panier et parcourt le site. Il ne vérifie ni stock, ni commandes, ni paiements ; coupons sans valeur monétaire et aucun conseil agronomique.",
    searchPlaceholder: "Rechercher un produit, un fruit ou une herbe…", searchLabel: "Rechercher des produits agricoles",
    filterLabel: "Filtrer par catégorie", categoryPillsLabel: "Filtrer les produits par catégorie",
    sortLabel: "Trier les annonces par prix", sortLow: "Prix démo croissant", sortHigh: "Prix démo décroissant", sortRegularLow: "Prix régulier croissant",
    countProducts: "produits", countProduct: "produit", countListings: "annonces démo", showMoreListings: "Voir plus d’annonces", inKitchen: "En cuisine",
    navMembership: "Adhésion", navExperience: "Visite de la ferme", navOperations: "Opérations", navNetwork: "Producteurs & carrières",
    membershipKicker: "CONCEPT DE PROGRAMME ACHETEURS", membershipKickerRight: "L’ADHÉSION N’EST PAS UNE PART DE CAPITAL",
    membershipEyebrow: "Un partenariat plus étroit",
    membershipTitle: "Grandissons ensemble.<br><em>Préparons la suite.</em>",
    membershipIntro: "Un programme proposé aux acheteurs grossistes admissibles, avec un espace distinct pour découvrir d’éventuels projets de participation au capital. Le programme et toute structure de propriété nécessitent des conditions formelles avant leur lancement.",
    memberLabel: "01 / ADHÉSION ACHETEUR · PROPOSÉE", memberTitle: "Mieux acheter ensemble.",
    memberCopy: "L’adhésion est destinée aux acheteurs grossistes admissibles. Les vérifications d’admissibilité, les conditions et la date de lancement ne sont pas encore définies.",
    memberDiscount: "réduction proposée sur tous les produits", freeDelivery: "GRATUITE", memberDelivery: "livraison proposée",
    memberTerms: "Ces avantages sont uniquement proposés dans cette démonstration. Aucune réduction ni livraison gratuite n’est actuellement disponible. Les prix, produits admissibles, destinations et conditions devront être confirmés par écrit.",
    memberCta: "Se renseigner sur une future adhésion",
    shareholderLabel: "02 / PARTICIPATION AU CAPITAL · INFORMATION",
    shareholderTitle: "La propriété est une autre démarche.",
    shareholderCopy: "Un membre n’est pas automatiquement actionnaire. Cette démonstration ne propose ni n’émet d’actions, ne sollicite pas d’investissement et ne promet ni dividendes, ni droits de vote, ni rendement.",
    shareholderNote: "Toute future possibilité d’actionnariat nécessiterait une structure d’entreprise vérifiée, des documents officiels, des critères d’admissibilité et un examen juridique propre à chaque juridiction.",
    shareholderCta: "Se renseigner sur de futurs projets de participation ↗",
    membershipDisclaimer: "Concept de portfolio uniquement : le programme d’adhésion n’est pas actif, la réduction proposée de 40 % et la livraison gratuite ne sont pas disponibles, et aucune action n’est proposée ou émise. N’envoyez pas d’argent et ne considérez pas cette page comme une offre d’investissement.",
    experienceKicker: "DÉCOUVRIR LE CONCEPT DE LA FERME", experienceKickerRight: "GALERIE · RÉGIONS · ACCÈS ACHETEURS",
    experienceEyebrow: "Choisissez votre parcours",
    experienceTitle: "Regardez de plus près<br><em>et faites le tour.</em>",
    experienceIntro: "Découvrez l’histoire de la ferme à votre rythme, explorez les régions agricoles, consultez l’aperçu d’un futur portail acheteurs ou demandez un échange virtuel guidé sur l’approvisionnement.",
    selfTourLabel: "01 / VISITE AUTONOME", selfTourTitle: "Parcourez l’histoire de la ferme.",
    selfTourCopy: "Découvrez la galerie des champs, machines, travailleurs et maisons, puis les récoltes et le catalogue. Les images sont illustratives et ne prouvent pas l’existence d’une ferme précise.",
    selfTourCta: "Commencer la visite numérique ↗", harvestTourCta: "Voir les récoltes ↓",
    regionsTourLabel: "02 / RÉGIONS AGRICOLES", regionsTourTitle: "Explorer les territoires.",
    regionsTourCopy: "Découvrez les marchés représentés dans ce concept de portfolio, des États-Unis et d’Europe à l’Afrique. Aucune adresse de ferme ni origine d’approvisionnement actuelle n’est vérifiée ici.",
    regionsTourCta: "Explorer les régions ↗",
    portalLabel: "03 / PORTAIL ACHETEURS ET PRODUCTEURS", portalTitle: "Un concept de portail, pas une connexion.",
    portalCopy: "Un futur espace sécurisé pourrait réunir briefs acheteurs, documents de commande et mises à jour d’expédition. Aucun compte, commande en direct ni suivi n’est disponible dans cette démonstration.",
    portalBriefs: "Briefs acheteurs", portalOrders: "Documents de commande", portalShipments: "Suivi des expéditions",
    planned: "Prévu", portalCta: "Se renseigner sur un futur portail ↗",
    guidedLabel: "04 / ÉCHANGE GUIDÉ", guidedTitle: "Parlons de votre besoin d’approvisionnement.",
    guidedCopy: "Demandez un échange virtuel guidé sur les produits, les régions agricoles et les exigences commerciales. Cette démonstration ne propose ni ne confirme de visite physique.",
    guidedCta: "Demander une visite virtuelle guidée",
    experienceDisclaimer: "La demande de visite ouvre WhatsApp avec un message prérempli ; l’envoyer permet de demander un échange, pas de confirmer un rendez-vous. Vérifiez directement tout lieu, horaire et disponibilité réels.",
    replyStorage: "Rincez les fruits et légumes à l’eau courante propre avant de les manger ou de les préparer ; n’utilisez pas de savon. Réfrigérez rapidement les aliments périssables et séparez-les des viandes crues. Les besoins varient selon le produit. Consultez le guide FDA.",
    replyCart: "Le panier démo sert à essayer le paiement fictif. Dites « ajouter [produit] au panier », « retirer [produit] du panier » ou demandez l’ouverture du paiement. Aucune commande ni aucun paiement n’est effectué.",
    replyNoStock: "Cette démonstration ne permet pas de vérifier les stocks ni la disponibilité. Vous pouvez rechercher ce produit sur des marchés externes ci-dessous ; les résultats ne sont pas vérifiés et ces liens ne sont pas affiliés.",
    replyFound: "J’ai trouvé {name} dans le catalogue indicatif. Cela ne confirme pas sa disponibilité actuelle.",
    assistantOpenProducts: "Voici le catalogue. Recherchez une culture ou comparez les catégories et formats démo.",
    assistantOpenCheckout: "Voici votre panier démo. Modifiez le nombre de colis et consultez tout coupon actif.",
    assistantShowingProduct: "{count} annonces démo pour {name} ont été trouvées, avec prix réguliers et promotions de 10 %.",
    assistantShowingCategory: "Voici les annonces {name}, avec comparaison des prix réguliers, promotions et formats.",
    assistantAddedProduct: "{quantity} × {name} a été ajouté au panier démo à {price}/kg, en colis de {kg} kg. Modifiez le nombre de colis au paiement.",
    assistantQuantityLimit: "Choisissez entre 1 et 1 000 colis démo par annonce. Votre panier n’a pas été modifié.",
    assistantRemovedProduct: "{name} a été retiré du panier démo.",
    assistantClearedCart: "Le panier démo a été vidé.",
    assistantCannotFind: "Je ne trouve pas cette culture dans le catalogue démo. Essayez un nom plus court ou parcourez les annonces ; vous pouvez aussi préparer un brief acheteur.",
    assistantNotInCart: "{name} ne figure pas dans le panier démo.",
    assistantHelp: "Je peux trouver des cultures et leurs prix, comparer les formats, gérer le panier, afficher les promotions démo et ouvrir les pages Intrants agricoles, Régions ou Contact. Essayez « prix épinard », « ajouter épinard colis 5 kg », « afficher fruits » ou « ouvrir intrants agricoles ». Prix et coupons fictifs.",
    assistantRouteReply: "Bien sûr — voici la page {destination}.",
    assistantViewCatalog: "Voir les annonces correspondantes ↗", assistantViewCart: "Voir mon panier démo ↗",
    assistantViewFarmInputs: "Ouvrir le guide des intrants ↗", assistantViewBuyerBrief: "Préparer un brief acheteur ↗",
    assistantViewTour: "Explorer la visite de la ferme ↗", assistantViewRegions: "Explorer les régions ↗",
    assistantViewTeam: "Découvrir l’équipe ↗", assistantViewOperations: "Voir les opérations agricoles ↗",
    assistantViewHarvests: "Découvrir les récoltes ↗", assistantViewFarmLife: "Découvrir la vie à la ferme ↗",
    assistantViewOpportunities: "Voir les possibilités pour producteurs et carrières ↗", assistantViewPrivacy: "Lire la notice de confidentialité ↗",
    assistantViewPortal: "Aperçu du portail acheteurs ↗", assistantViewHome: "Retour à l’accueil ↗",
    assistantViewMembership: "Voir le programme acheteurs ↗", assistantViewAbout: "Lire le concept ↗",
    assistantDestInputs: "Intrants agricoles", assistantDestBrief: "formulaire acheteur", assistantDestTour: "visite de la ferme",
    assistantDestTeam: "équipe agricole", assistantDestRegions: "régions agricoles", assistantDestOperations: "opérations agricoles",
    assistantDestHarvests: "récoltes", assistantDestFarmLife: "terres et machines agricoles",
    assistantDestOpportunities: "informations pour producteurs et carrières", assistantDestPrivacy: "notice de confidentialité",
    assistantDestPortal: "aperçu du portail acheteurs", assistantDestHome: "page d’accueil",
    assistantDestMembership: "informations du programme acheteurs", assistantDestAbout: "section à propos",
    assistantAddSuggested: "Ajouter le colis plus grand",
    assistantPriceReply: "{name} · colis démo de {kg} kg : prix régulier {list}/kg ; promotion démo {sale}/kg (−10 %). Prix par colis indicatifs : {listPack} régulier et {salePack} en promotion. Ce ne sont pas des offres.",
    assistantProductInfo: "Note alimentaire générale : {nutrition} Une utilisation courante en cuisine : {use}.",
    assistantAvailabilityReply: "Je peux afficher l’annonce démo de {name}, mais cette démo n’a pas de flux de stock en direct et ne peut pas confirmer la disponibilité.",
    assistantUpsellReply: "Pour un plus gros volume, le colis de {kg} kg affiche un prix indicatif au kilo plus bas ({price}/kg). Comparez avant d’ajouter.",
    assistantCouponReply: "État du coupon démo : {status}. Les coupons sont simulés, enregistrés dans ce navigateur et sans valeur monétaire.",
    assistantDealsReply: "J’ai filtré les annonces en promotion démo. Chaque prix réduit est une remise indicative de 10 % par rapport au prix régulier de démonstration.",
    replyFallback: "Je peux vous renseigner sur le catalogue, la conservation de base ou le panier démo. Si le produit est absent, essayez une recherche externe ci-dessous. Je ne vérifie pas les vendeurs tiers.",
    externalSearch: "Chercher sur des marchés externes (lien non affilié) ↗",
    categoryLeafy: "Légumes-feuilles", categoryRoots: "Racines et bulbes", categoryBrassicas: "Brassicacées",
    categoryFruiting: "Légumes-fruits", categorySquash: "Courges et gourdes",
    categoryLegumes: "Légumineuses", categoryFruit: "Fruits", categoryGrains: "Céréales",
    categoryHerbs: "Herbes aromatiques", categoryNuts: "Noix et graines"
  },
  de: {
    gateEyebrow: "KÄUFERZUGANG · PORTFOLIO-DEMO",
    gateTitle: "Ein besserer Markt<br><em>beginnt mit einem Gespräch.</em>",
    gateIntro: "Geben Sie einige geschäftliche Angaben ein, um Zugang zur Big Farmer USA-Demo anzufragen. Mit Ihrer Einwilligung werden die Angaben an unsere private Lead-Datenbank gesendet, damit wir den Zugang verwalten und Ihre Anfrage beantworten können.",
    gateStoryNote: "Mit Sorgfalt vom Feld zum Markt.",
    gateFormEyebrow: "KURZE VORSTELLUNG",
    gateFormTitle: "Erzählen Sie uns ein wenig über sich.",
    gateName: "Vollständiger Name", gateCompany: "Unternehmen", gateEmail: "Geschäftliche E-Mail", gateCountry: "Land oder Region",
    gateVisitorType: "Wie möchten Sie diese Website nutzen?", gateSelectVisitor: "Bitte auswählen", gateBuyer: "Einkäufer",
    gateGrower: "Landwirt oder Lieferant", gateCareers: "Karriere oder Farmarbeit",
    gateConsent: "Ich willige ein, dass Big Farmer USA diese Angaben für den Demo-Zugang und zur Beantwortung meiner Anfrage speichert. Sie werden nach 12 Monaten gelöscht. Siehe",
    gatePrivacyLink: "Datenschutzhinweis", gateButton: "Website öffnen",
    gatePrivacy: "Ihre Angaben werden erst nach Ihrer Einwilligung gesendet und nicht in diesem Browser gespeichert. Das Formular muss vor dem Empfang von Einträgen konfiguriert werden. Diese Browser-Sperre kann umgangen werden und schützt keine statischen Website-Inhalte. Bitte keine sensiblen Daten eingeben.",
    gateSubmitting: "Ihre Angaben werden gesendet…",
    gateSuccess: "Ihre Angaben wurden gespeichert. Website wird geöffnet…",
    gateSavedNotRemembered: "Ihre Angaben wurden gespeichert, aber dieser Browser konnte den Zugang nicht speichern. Nach dem Aktualisieren kann das Formular erneut erscheinen.",
    gateStorageUnavailable: "Dieser Browser blockiert gespeicherte Zugänge. Nach dem Aktualisieren kann das Formular erneut erscheinen.",
    storageNotConfigured: "Die Lead-Speicherung ist noch nicht konfiguriert. Bitte versuchen Sie es später erneut.",
    submitFailed: "Ihre Angaben konnten nicht gespeichert werden. Prüfen Sie die Verbindung und versuchen Sie es erneut.",
    buyerName: "Ihr Name", buyerCompany: "Unternehmen", buyerEmail: "Geschäftliche E-Mail",
    buyerDestination: "Lieferziel", buyerRequirements: "Wonach suchen Sie?",
    buyerConsent: "Ich willige in die Speicherung dieser Anfrage ein, damit Big Farmer USA antworten kann. Sie wird nach 12 Monaten gelöscht. Siehe",
    formSubmitting: "Ihre Anfrage wird gesendet…", formSuccess: "Ihre Anfrage wurde gespeichert. Wir melden uns bei Ihnen.",
    formError: "Ihre Anfrage konnte nicht gesendet werden. Prüfen Sie die Verbindung und versuchen Sie es erneut.",
    topline: "Mit Sorgfalt vom Feld zum Markt", navApproach: "Über uns", navFarmLife: "Landleben", navPeople: "Unser Team",
    navHarvests: "Ernte", navRegions: "Anbauregionen", navCatalog: "Produkte",
    navBuyers: "Für Einkäufer", requestQuote: "Angebot anfragen", toolsKicker: "06 / EINKÄUFER-TOOLS",
    toolsKickerRight: "PRAKTISCHE HILFE, KLARE GRENZEN", toolsEyebrow: "Gute Informationen kommen weit",
    toolsTitle: "Ein wenig Hilfe<br><em>für den nächsten Schritt.</em>",
    toolsIntro: "Entdecken Sie Grundlagen zum sicheren Umgang, stellen Sie dem Demo-Assistenten eine Frage oder suchen Sie nach Produkten außerhalb dieses beispielhaften Katalogs. Dieser Prototyp verarbeitet keine Zahlungen und bestätigt keine Verfügbarkeit.",
    assistantCardTitle: "Eine hilfreiche erste Antwort.",
    assistantCardCopy: "Fragen Sie nach Produkten, einem Einkaufsbrief oder der grundlegenden Lebensmittellagerung. Der Assistent ist eine lokale Demo, kein Live-Agent und keine Lebensmittelsicherheitsbehörde.",
    openAssistant: "Farm-Assistent öffnen", freshTitle: "Frische Produkte richtig lagern.",
    freshCopy: "Obst und Gemüse vor dem Zubereiten oder Essen unter sauberem fließendem Wasser abspülen. Keine Seife oder Haushaltsreiniger verwenden. Produkte von rohem Fleisch und dessen Säften getrennt halten.",
    fdaGuide: "FDA-Leitfaden für sichere Frischprodukte ↗", preserveTitle: "Mit geprüften Methoden haltbar machen.",
    preserveCopy: "Für das Einkochen zu Hause aktuelle, geprüfte Rezepte sowie die darin angegebene Ausrüstung und Methode verwenden. Verarbeitungszeiten nicht schätzen und keine ungeprüften Verfahren für ungekühlt haltbare Lebensmittel einsetzen.",
    preserveGuide: "National Center for Home Food Preservation ↗", freezeTitle: "Für längere Lagerung einfrieren.",
    freezeCopy: "Einfrieren kann die Lebensmittelqualität erhalten; die Vorbereitung hängt jedoch vom jeweiligen Produkt ab. Für Waschen, Schneiden, Blanchieren und Verpacken einen verlässlichen produktspezifischen Leitfaden verwenden.",
    freezeGuide: "USDA/NCHFP-Hinweise zum Einfrieren ↗",
    toolsDisclaimer: "Nur allgemeine Bildungsinformationen. Befolgen Sie aktuelle örtliche Empfehlungen zur Lebensmittelsicherheit und die Anweisungen für das jeweilige Lebensmittel und Gerät.",
    languageNote: "Der Sprachwähler übersetzt Hauptnavigation, Katalogsteuerung, Assistentenantworten, Einkäufer-Tools, Tourkarten, Portalvorschau und Mitgliedschaftsbereich. Detaillierte Informationen zu Farmbetrieb, Karriere und Produkten bleiben in dieser Demo auf Englisch.",
    navFarmInputs: "Betriebsmittel", navCheckout: "Demo-Kasse",
    catalogCartCount: "Produkte ausgewählt", checkoutRemove: "Entfernen",
    catalogIntro: "{listings} illustrative Demo-Angebote für {crops} Kulturen und fünf beispielhafte Packungsgrößen. Vergleichen Sie reguläre Preise und 10 % Demo-Rabattpreise in USD/kg. Produkte, Packungen, Bestand und Preise sind keine geprüften Angebote.",
    demoPriceLabel: "REGULÄRER PREIS", demoSaleLabel: "DEMO-RABATT · 10 %", demoPriceUnit: "/ kg",
    demoPackLabel: "DEMO-PACKUNG · {kg} KG",
    demoPriceNote: "Nur illustrative USD/kg-Preise. Demo-Rabatt und Packgrößen sind Beispiele; Bestand, Lieferung und Steuern sind nicht bestätigt.",
    reviewDemoCart: "Demo-Warenkorb prüfen ↗", checkoutEyebrow: "BEISPIEL-KÄUFERABLAUF",
    checkoutTitle: "Prüfen Sie Ihren<br><em>Demo-Warenkorb.</em>",
    checkoutIntro: "Ändern Sie Mengen, sehen Sie den beispielhaften Zwischensumme und testen Sie den Demo-Kassiervorgang. Es wird keine Bestellung ausgelöst und keine Zahlung erfasst.",
    checkoutEmptyTitle: "Ihr Demo-Warenkorb ist leer.",
    checkoutEmptyCopy: "Wählen Sie Produkte aus dem Katalog, um sie hier zu sehen.",
    checkoutProduct: "Produkt", checkoutQuantity: "Anzahl der Packungen", checkoutLineTotal: "Zeilensumme",
    checkoutSubtotal: "Demo-Zwischensumme nach Rabatt", checkoutCouponLabel: "5 % Demo-Coupon",
    checkoutGrandTotal: "Demo-Summe nach Coupon", checkoutButton: "Demo-Kassiervorgang abschließen",
    checkoutComplete: "Demo-Warenkorb-Übersicht. Listenwert {listTotal}; Zwischensumme nach 10 % Demo-Rabatt {saleSubtotal}; Coupon-Rabatt {couponDiscount}; Demo-Summe {total}. Keine echte Bestellung oder Zahlung.",
    couponActive: "Aktiver Demo-Coupon {code} wird einmalig angewendet. Gültig bis {date}.",
    couponNone: "Jeder Demo-Kassiervorgang bringt einen 5 %-Coupon für den nächsten Demo-Kassiervorgang.",
    couponEarned: "Ihr neuer Demo-Coupon lautet {code} und ist bis {date} gültig. Er ist für den nächsten Demo-Warenkorb verfügbar.",
    couponStorageWarning: "Coupon-Speicherung ist nicht verfügbar; der Demo-Coupon bleibt nach einem Neuladen eventuell nicht erhalten.",
    couponTerms: "Simulierter Coupon, einmalig auf den nächsten Demo-Warenkorb anwendbar, 30 Tage gültig, nicht kombinierbar und ohne Geldwert. Kein echter Kauf oder Zahlung.",
    checkoutEmptyMessage: "Fügen Sie mindestens ein Produkt hinzu, um den Demo-Kassiervorgang zu testen.",
    checkoutDisclaimer: "Nur Demo. Preise sind Beispiele und keine Angebote. Bestand, Lieferung und Steuern werden nicht geprüft oder berechnet. Es erfolgt keine Bestellung und Zahlung.",
    catalogFlowMessage: "Danke, {name} – Ihre Anfrage wurde erfasst. Entdecken Sie über 1.000 Beispielangebote und testen Sie den Demo-Warenkorb.",
    gateProductsWelcome: "Willkommen, {name}! Entdecken Sie über 1.000 Beispielangebote, vergleichen Sie reguläre und reduzierte Demo-Preise und testen Sie den Warenkorb.",
    cartCount: "Produkte im Demo-Warenkorb", cartEmpty: "Wählen Sie Produkte aus dem Katalog, um sie in den Demo-Warenkorb zu legen.",
    clearCart: "Leeren", addToCart: "In Demo-Warenkorb +", inCart: "Im Demo-Warenkorb ✓",
    prepareBrief: "Einkaufsbrief vorbereiten", assistantLauncher: "Farm-Assistent fragen",
    assistantTitle: "Feldratgeber-Assistent", assistantStatus: "Kostenloser Website-Helfer · auf dieser Seite verfügbar",
    assistantGreeting: "Hallo, ich bin Ihr Farm-Guide. Ich finde Produkte und Demo-Preise, vergleiche Packgrößen, stelle einen Demo-Warenkorb zusammen oder öffne eine passende Seite. Was darf ich für Sie tun?",
    quickStorage: "Lagerungstipps", quickCatalog: "Demo-Angebote ansehen", quickCart: "Warenkorb prüfen", quickInputs: "Betriebsmittel",
    assistantInputLabel: "Frage stellen", inputPlaceholder: "Zum Beispiel „Preis Spinat“, „Spinat 5-kg-Pack hinzufügen“ oder „Betriebsmittel öffnen“…",
    send: "Senden", assistantDisclaimer: "Freundlicher, regelbasierter Website-Guide, keine Live-KI. Er durchsucht Angebote, vergleicht Demo-Preise, verwaltet den Demo-Warenkorb und navigiert auf der Website. Keine Bestände, Bestellungen, Zahlungen, Coupons mit Geldwert oder Anbauberatung.",
    searchPlaceholder: "Produkt, Obst oder Kräuter suchen…", searchLabel: "Landwirtschaftliche Produkte suchen",
    filterLabel: "Nach Kategorie filtern", categoryPillsLabel: "Produkte nach Kategorie filtern",
    sortLabel: "Angebote nach Preis sortieren", sortLow: "Niedrigster Demo-Preis zuerst", sortHigh: "Höchster Demo-Preis zuerst", sortRegularLow: "Niedrigster regulärer Preis zuerst",
    countProducts: "Produkte", countProduct: "Produkt", countListings: "Demo-Angebote", showMoreListings: "Mehr Angebote anzeigen", inKitchen: "In der Küche",
    navMembership: "Mitgliedschaft", navExperience: "Farmrundgang", navOperations: "Betrieb", navNetwork: "Erzeuger & Karriere",
    membershipKicker: "KONZEPT FÜR EINKÄUFERPROGRAMM", membershipKickerRight: "MITGLIEDSCHAFT IST KEINE BETEILIGUNG",
    membershipEyebrow: "Eine engere Partnerschaft",
    membershipTitle: "Gemeinsam wachsen.<br><em>Die Zukunft gestalten.</em>",
    membershipIntro: "Ein vorgeschlagenes Programm für berechtigte Großhandelseinkäufer mit einem getrennten Bereich für Informationen zu möglichen Beteiligungsplänen. Vor dem Start benötigen das Programm und jede Eigentümerstruktur verbindliche Bedingungen.",
    memberLabel: "01 / EINKÄUFER-MITGLIEDSCHAFT · VORGESCHLAGEN",
    memberTitle: "Gemeinsam besser einkaufen.",
    memberCopy: "Die Mitgliedschaft richtet sich an berechtigte Großhandelseinkäufer. Prüfungen, Bedingungen und Starttermin stehen noch nicht fest.",
    memberDiscount: "vorgeschlagener Rabatt auf alle Waren", freeDelivery: "KOSTENLOS", memberDelivery: "vorgeschlagener Liefervorteil",
    memberTerms: "Dies sind nur vorgeschlagene Demo-Vorteile. Derzeit gibt es weder Rabatt noch kostenlose Lieferung. Preise, berechtigte Waren, Lieferziele und Bedingungen müssen schriftlich bestätigt werden.",
    memberCta: "Nach einer künftigen Mitgliedschaft fragen",
    shareholderLabel: "02 / BETEILIGUNG · NUR INFORMATIONEN",
    shareholderTitle: "Eine Beteiligung ist ein anderes Thema.",
    shareholderCopy: "Mitglieder sind nicht automatisch Anteilseigner. Diese Demo bietet oder emittiert keine Anteile, wirbt nicht um Investitionen und verspricht weder Dividenden noch Stimmrechte oder Renditen.",
    shareholderNote: "Eine künftige Beteiligungsmöglichkeit würde eine verifizierte Unternehmensstruktur, formelle Unterlagen, Zulassungskriterien und eine länderspezifische rechtliche Prüfung erfordern.",
    shareholderCta: "Nach künftigen Beteiligungsplänen fragen ↗",
    membershipDisclaimer: "Nur ein Portfolio-Konzept: Das Mitgliedschaftsprogramm ist nicht aktiv, der vorgeschlagene Rabatt von 40 % und die kostenlose Lieferung sind nicht verfügbar, und es werden keine Anteile angeboten oder ausgegeben. Senden Sie kein Geld und behandeln Sie diese Seite nicht als Anlageangebot.",
    experienceKicker: "DAS FARMKONZEPT ENTDECKEN", experienceKickerRight: "GALERIE · REGIONEN · EINKÄUFERZUGANG",
    experienceEyebrow: "Wählen Sie Ihren Rundgang",
    experienceTitle: "Schauen Sie sich<br><em>genauer um.</em>",
    experienceIntro: "Entdecken Sie die Farmgeschichte in Ihrem Tempo, erkunden Sie Anbauregionen, sehen Sie eine Vorschau des künftigen Einkäuferportals oder fragen Sie ein virtuelles Beratungsgespräch zur Beschaffung an.",
    selfTourLabel: "01 / SELBSTGEFÜHRTER RUNDGANG", selfTourTitle: "Die Farmgeschichte erkunden.",
    selfTourCopy: "Sehen Sie die Galerie mit Feldern, Maschinen, Beschäftigten und Farmhäusern und anschließend Ernte und Produktkatalog. Die Bilder dienen der Illustration und belegen keinen konkreten Betrieb.",
    selfTourCta: "Digitalen Rundgang starten ↗", harvestTourCta: "Weiter zur Ernte ↓",
    regionsTourLabel: "02 / ANBAUREGIONEN", regionsTourTitle: "Die Regionen entdecken.",
    regionsTourCopy: "Sehen Sie die in diesem Portfoliokonzept dargestellten Märkte von den USA und Europa bis Afrika. Farmadressen und aktuelle Beschaffungsursprünge sind hier nicht verifiziert.",
    regionsTourCta: "Regionen ansehen ↗",
    portalLabel: "03 / EINKÄUFER- UND ERZEUGERPORTAL", portalTitle: "Portalvorschau statt Anmeldung.",
    portalCopy: "Ein künftiger sicherer Bereich könnte Einkaufsbriefe, Bestelldokumente und Versandupdates bündeln. In dieser Demo gibt es keine Konten, Live-Bestellungen oder Sendungsverfolgung.",
    portalBriefs: "Einkaufsbriefe", portalOrders: "Bestelldokumente", portalShipments: "Versandupdates",
    planned: "Geplant", portalCta: "Nach einem künftigen Portal fragen ↗",
    guidedLabel: "04 / GEFÜHRTER RUNDGANG", guidedTitle: "Beschaffung gemeinsam besprechen.",
    guidedCopy: "Fragen Sie ein virtuelles Gespräch zu Produkten, Anbauregionen und Handelsanforderungen an. Diese Demo bietet oder bestätigt keine Besuche auf einem realen Hof.",
    guidedCta: "Virtuellen Rundgang anfragen",
    experienceDisclaimer: "Die Touranfrage öffnet WhatsApp mit einem Nachrichtenentwurf. Das Senden bittet um ein Gespräch und bestätigt keinen Termin. Echten Ort, Zeit und Verfügbarkeit bitte direkt abstimmen.",
    replyStorage: "Obst und Gemüse vor dem Essen oder Zubereiten unter sauberem fließendem Wasser abspülen; keine Seife verwenden. Verderbliche Lebensmittel zeitnah kühlen und von rohem Fleisch getrennt halten. Die Lagerung hängt vom Produkt ab. Siehe FDA-Leitfaden.",
    replyCart: "Der Demo-Warenkorb dient zum Ausprobieren der Demo-Kasse. Sagen Sie „[Produkt] in den Warenkorb“, „[Produkt] entfernen“ oder bitten Sie mich, die Kasse zu öffnen. Es werden keine Bestellung oder Zahlung ausgelöst.",
    replyNoStock: "In dieser Demo kann ich Lagerbestand oder Verfügbarkeit nicht prüfen. Unten können Sie auf externen Marktplätzen nach dem Produkt suchen; die Ergebnisse sind nicht geprüft und die Links sind keine Affiliate-Links.",
    replyFound: "{name} ist im beispielhaften Katalog enthalten. Das bestätigt keine aktuelle Verfügbarkeit.",
    assistantOpenProducts: "Hier ist der Produktkatalog. Suchen Sie nach Kulturen oder vergleichen Sie Kategorien und Demo-Packgrößen.",
    assistantOpenCheckout: "Hier ist Ihr Demo-Warenkorb. Ändern Sie die Packungsanzahl und prüfen Sie aktive Demo-Coupons.",
    assistantShowingProduct: "Ich habe {count} Demo-Angebote für {name} mit regulären Preisen und 10 % Demo-Rabatt gefunden.",
    assistantShowingCategory: "Hier sind die {name}-Angebote mit regulären Preisen, Demo-Rabatten und Packgrößen.",
    assistantAddedProduct: "{quantity} × {name} wurde für {price}/kg mit einer {kg}-kg-Demo-Packung hinzugefügt. Die Packungsanzahl lässt sich an der Kasse ändern.",
    assistantQuantityLimit: "Bitte wählen Sie 1 bis 1.000 Demo-Packungen pro Angebot. Ihr Warenkorb wurde nicht geändert.",
    assistantRemovedProduct: "{name} wurde aus dem Demo-Warenkorb entfernt.",
    assistantClearedCart: "Der Demo-Warenkorb wurde geleert.",
    assistantCannotFind: "Diese Kultur finde ich im Demo-Katalog nicht. Versuchen Sie einen kürzeren Namen oder stöbern Sie in den Angeboten. Für eine Beschaffungsanfrage können Sie einen Einkaufsbrief vorbereiten.",
    assistantNotInCart: "{name} ist derzeit nicht im Demo-Warenkorb.",
    assistantHelp: "Ich finde Kulturen und Preise, vergleiche Packgrößen, verwalte den Warenkorb, zeige Demo-Angebote und öffne Seiten wie Betriebsmittel, Regionen oder Kontakt. Versuchen Sie „Preis Spinat“, „Spinat 5-kg-Pack hinzufügen“, „Obst zeigen“ oder „Betriebsmittel öffnen“. Preise und Coupons sind Beispiele.",
    assistantRouteReply: "Gern — hier ist die Seite {destination}.",
    assistantViewCatalog: "Passende Angebote ansehen ↗", assistantViewCart: "Demo-Warenkorb prüfen ↗",
    assistantViewFarmInputs: "Leitfaden zu Betriebsmitteln öffnen ↗", assistantViewBuyerBrief: "Einkaufsbrief vorbereiten ↗",
    assistantViewTour: "Farmrundgang ansehen ↗", assistantViewRegions: "Anbauregionen ansehen ↗",
    assistantViewTeam: "Team kennenlernen ↗", assistantViewOperations: "Farmbetrieb ansehen ↗",
    assistantViewHarvests: "Ernte ansehen ↗", assistantViewFarmLife: "Farmleben entdecken ↗",
    assistantViewOpportunities: "Möglichkeiten für Erzeuger und Jobs ansehen ↗", assistantViewPrivacy: "Datenschutzhinweis lesen ↗",
    assistantViewPortal: "Einkäuferportal ansehen ↗", assistantViewHome: "Zur Startseite ↗",
    assistantViewMembership: "Einkäuferprogramm ansehen ↗", assistantViewAbout: "Das Konzept kennenlernen ↗",
    assistantDestInputs: "Betriebsmittel", assistantDestBrief: "Einkaufsanfrageformular", assistantDestTour: "Farmrundgang",
    assistantDestTeam: "Farmteam", assistantDestRegions: "Anbauregionen", assistantDestOperations: "Farmbetrieb",
    assistantDestHarvests: "Ernte", assistantDestFarmLife: "Farmflächen und Maschinen",
    assistantDestOpportunities: "Informationen für Erzeuger und Karriere", assistantDestPrivacy: "Datenschutzhinweis",
    assistantDestPortal: "Vorschau des Einkäuferportals", assistantDestHome: "Startseite",
    assistantDestMembership: "Informationen zum Einkäuferprogramm", assistantDestAbout: "Über-uns-Bereich",
    assistantAddSuggested: "Größere Packung hinzufügen",
    assistantPriceReply: "{name} · {kg}-kg-Demo-Packung: Listenpreis {list}/kg; Demo-Preis {sale}/kg (10 % Rabatt). Beispielpreise je Packung: regulär {listPack}, im Demo-Verkauf {salePack}. Keine echten Angebote.",
    assistantProductInfo: "Allgemeine Lebensmittelinformation: {nutrition} Häufige Verwendung in der Küche: {use}.",
    assistantAvailabilityReply: "Ich kann das Demo-Angebot für {name} anzeigen, aber diese Demo hat keinen Live-Bestandsfeed und kann die Verfügbarkeit nicht bestätigen.",
    assistantUpsellReply: "Wenn Sie mehr Menge benötigen, bietet die {kg}-kg-Packung einen niedrigeren beispielhaften Kilopreis ({price}/kg). Vergleichen Sie erst, bevor Sie etwas hinzufügen.",
    assistantCouponReply: "Status Ihres Demo-Coupons: {status}. Coupons sind simuliert, nur in diesem Browser gespeichert und ohne Geldwert.",
    assistantDealsReply: "Ich habe die Demo-Rabattangebote gefiltert. Jeder reduzierte Preis ist ein beispielhafter Abschlag von 10 % auf den Demo-Listenpreis.",
    replyFallback: "Ich helfe bei Katalogprodukten, grundlegender Lagerung oder dem Demo-Warenkorb. Fehlt das Produkt, versuchen Sie unten eine externe Suche. Drittanbieter werden nicht geprüft.",
    externalSearch: "Auf externen Marktplätzen suchen (kein Affiliate-Link) ↗",
    categoryLeafy: "Blattgemüse", categoryRoots: "Wurzeln und Knollen", categoryBrassicas: "Kohlgemüse",
    categoryFruiting: "Fruchtgemüse", categorySquash: "Kürbisgewächse",
    categoryLegumes: "Hülsenfrüchte", categoryFruit: "Obst", categoryGrains: "Getreide",
    categoryHerbs: "Kräuter", categoryNuts: "Nüsse und Samen"
  }
};

const categoryTranslationKeys = {
  "Leafy greens": "categoryLeafy", "Roots & bulbs": "categoryRoots", Brassicas: "categoryBrassicas",
  "Fruiting vegetables": "categoryFruiting", "Squash & gourds": "categorySquash",
  "Legumes & pulses": "categoryLegumes", Fruit: "categoryFruit", Grains: "categoryGrains",
  Herbs: "categoryHerbs", "Nuts & seeds": "categoryNuts"
};

const demoPriceBase = {
  "Leafy greens": 2.4,
  "Roots & bulbs": 1.8,
  Brassicas: 2.2,
  "Fruiting vegetables": 2.5,
  "Squash & gourds": 2,
  "Legumes & pulses": 2.8,
  Fruit: 3.2,
  Grains: 1.6,
  Herbs: 5.2,
  "Nuts & seeds": 7.5
};

const listingFormats = [
  { packKg: 1, label: "1 kg sample pack", priceFactor: 1.12 },
  { packKg: 2, label: "2 kg sample pack", priceFactor: 1.06 },
  { packKg: 5, label: "5 kg sample pack", priceFactor: 1 },
  { packKg: 10, label: "10 kg sample pack", priceFactor: 0.96 },
  { packKg: 20, label: "20 kg sample pack", priceFactor: 0.92 }
];

const baseProducts = productGroups.flatMap((group) => group.products.split("|").map((baseName, index) => ({
  baseName,
  category: group.category,
  nutrition: group.nutrition,
  use: group.uses[index % group.uses.length],
  basePriceUsdPerKg: Number((demoPriceBase[group.category] + (index % 5) * 0.4).toFixed(2))
})));

const products = baseProducts.flatMap((baseProduct) => listingFormats.map((format) => {
  const listPriceUsdPerKg = Number((baseProduct.basePriceUsdPerKg * format.priceFactor).toFixed(2));
  return {
    ...baseProduct,
    name: `${baseProduct.baseName} — ${format.label}`,
    packKg: format.packKg,
    format: format.label,
    listPriceUsdPerKg,
    salePriceUsdPerKg: Number((listPriceUsdPerKg * 0.9).toFixed(2))
  };
}));

const demoPriceFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const demoCouponStorageKey = "bigFarmerDemoCouponV1";

const catalogGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const priceSort = document.querySelector("#price-sort");
const categoryPills = document.querySelector("#category-pills");
const resultCount = document.querySelector("#result-count");
const showMoreButton = document.querySelector("#show-more");
const selectedCount = document.querySelector("#selected-count");
const selectedPreview = document.querySelector("#selected-preview");
const clearSelectionButton = document.querySelector("#clear-selection");
const formMessage = document.querySelector("#form-message");
const catalogFlowStatus = document.querySelector("#catalog-flow-status");
const catalogCartBar = document.querySelector("#catalog-cart-bar");
const catalogCartCount = document.querySelector("#catalog-cart-count");
const checkoutItems = document.querySelector("#checkout-items");
const checkoutSubtotal = document.querySelector("#checkout-subtotal");
const checkoutCouponDiscount = document.querySelector("#checkout-coupon-discount");
const checkoutCouponStatus = document.querySelector("#checkout-coupon-status");
const checkoutMessage = document.querySelector("#checkout-message");
const checkoutButton = document.querySelector("#demo-checkout-button");
const selectedProducts = new Set();
const cartQuantities = new Map();
const pageSize = 12;
let visibleLimit = pageSize;
let activeCategory = "all";
let activeSort = "sale-low";
let currentLanguage = "en";
let activeDemoCoupon = null;
let couponStorageAvailable = true;

const categories = productGroups.map(({ category }) => category);

function text(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function readDemoCoupon() {
  try {
    const raw = localStorage.getItem(demoCouponStorageKey);
    if (!raw) return null;
    const coupon = JSON.parse(raw);
    if (typeof coupon.code !== "string" || !Number.isFinite(coupon.expiresAt) || coupon.expiresAt <= Date.now()) {
      localStorage.removeItem(demoCouponStorageKey);
      return null;
    }
    return coupon;
  } catch {
    couponStorageAvailable = false;
    return null;
  }
}

function saveDemoCoupon(coupon) {
  try {
    localStorage.setItem(demoCouponStorageKey, JSON.stringify(coupon));
    couponStorageAvailable = true;
  } catch {
    couponStorageAvailable = false;
  }
}

function formatDemoDate(timestamp) {
  return new Date(timestamp).toLocaleDateString(currentLanguage, { year: "numeric", month: "short", day: "numeric" });
}

activeDemoCoupon = readDemoCoupon();

function categoryName(category) {
  const key = categoryTranslationKeys[category];
  return key ? text(key) : category;
}

function updateCatalogSummary() {
  const formatter = new Intl.NumberFormat(currentLanguage);
  const listingCount = formatter.format(products.length);
  document.querySelector("#product-total").textContent = listingCount;
  document.querySelector("#hero-product-total").textContent = listingCount;
  document.querySelector("#catalog-button-total").textContent = listingCount;
  document.querySelector("#catalog-intro-copy").textContent = text("catalogIntro")
    .replace("{listings}", formatter.format(products.length))
    .replace("{crops}", formatter.format(baseProducts.length));
}

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "en";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("#language-switcher, #gate-language-switcher").forEach((selector) => {
    selector.value = currentLanguage;
  });
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = text(element.dataset.i18n);
    if (value.includes("<br>") || value.includes("<em>")) element.innerHTML = value;
    else element.textContent = value;
  });
  document.querySelector("#assistant-input").placeholder = text("inputPlaceholder");
  searchInput.placeholder = text("searchPlaceholder");
  searchInput.setAttribute("aria-label", text("searchLabel"));
  categoryFilter.setAttribute("aria-label", text("filterLabel"));
  priceSort.setAttribute("aria-label", text("sortLabel"));
  categoryPills.setAttribute("aria-label", text("categoryPillsLabel"));
  categoryFilter.querySelectorAll("option").forEach((option) => {
    if (option.value === "all") option.textContent = currentLanguage === "fr" ? "Toutes les catégories" : currentLanguage === "de" ? "Alle Kategorien" : "All categories";
    else option.textContent = categoryName(option.value);
  });
  categoryPills.querySelectorAll(".category-pill").forEach((pill) => {
    pill.textContent = categoryName(pill.dataset.category);
  });
  priceSort.querySelectorAll("option").forEach((option) => {
    if (option.dataset.i18n) option.textContent = text(option.dataset.i18n);
  });
  const assistantMessages = document.querySelector("#assistant-messages");
  assistantMessages.replaceChildren();
  const greeting = document.createElement("p");
  greeting.className = "assistant-message assistant-message-bot";
  greeting.textContent = text("assistantGreeting");
  assistantMessages.append(greeting);
  renderProducts();
  renderProductTypes();
  renderCheckout();
  updateCatalogSummary();
}

function renderProductTypes() {
  const typeGrid = document.querySelector("#product-type-grid");
  typeGrid.replaceChildren();
  productGroups.forEach((group, index) => {
    const names = group.products.split("|");
    const card = document.createElement("a");
    card.className = "product-type-card";
    card.href = "#catalog";
    card.setAttribute("aria-label", `${currentLanguage === "fr" ? "Parcourir" : currentLanguage === "de" ? "Ansehen" : "Browse"} ${categoryName(group.category)}: ${names.slice(0, 5).join(", ")}`);

    const number = document.createElement("span");
    number.className = "product-type-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const heading = document.createElement("h3");
    heading.textContent = categoryName(group.category);

    const examples = document.createElement("p");
    examples.textContent = `${names.slice(0, 5).join(" · ")}${names.length > 5 ? ` · +${names.length - 5} more` : ""}`;

    const count = document.createElement("span");
    count.className = "product-type-count";
    count.textContent = `${names.length * listingFormats.length} ${text("countListings")}`;

    card.append(number, heading, examples, count);
    card.addEventListener("click", () => {
      searchInput.value = "";
      activeCategory = group.category;
      categoryFilter.value = group.category;
      visibleLimit = pageSize;
      renderProducts();
    });
    typeGrid.append(card);
  });
}

function populateFilters() {
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = categoryName(category);
    categoryFilter.append(option);

    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "category-pill";
    pill.dataset.category = category;
    pill.textContent = categoryName(category);
    pill.addEventListener("click", () => {
      activeCategory = activeCategory === category ? "all" : category;
      categoryFilter.value = activeCategory;
      visibleLimit = pageSize;
      renderProducts();
    });
    categoryPills.append(pill);
  });
}

function getFilteredProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesQuery = !query || `${product.name} ${product.baseName} ${product.category}`.toLocaleLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  return filtered.sort((left, right) => {
    if (activeSort === "sale-high") return right.salePriceUsdPerKg - left.salePriceUsdPerKg;
    if (activeSort === "regular-low") return left.listPriceUsdPerKg - right.listPriceUsdPerKg;
    return left.salePriceUsdPerKg - right.salePriceUsdPerKg;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const shown = filtered.slice(0, visibleLimit);
  resultCount.textContent = `${filtered.length} ${filtered.length === 1 ? text("countProduct") : text("countProducts")}`;
  categoryFilter.value = activeCategory;
  categoryPills.querySelectorAll(".category-pill").forEach((pill) => {
    const isActive = pill.dataset.category === activeCategory;
    pill.classList.toggle("active", isActive);
    pill.setAttribute("aria-pressed", String(isActive));
  });

  if (!shown.length) {
    catalogGrid.innerHTML = '<p class="empty-state">No crops found. Try a different name or category.</p>';
  } else {
    catalogGrid.innerHTML = shown.map((product) => {
      const selected = selectedProducts.has(product.name);
      const initial = product.name.charAt(0).toUpperCase();
      const listPackPrice = demoPriceFormatter.format(product.listPriceUsdPerKg * product.packKg);
      const salePackPrice = demoPriceFormatter.format(product.salePriceUsdPerKg * product.packKg);
      return `<article class="product-card">
        <div class="product-card-top"><span class="product-category">${categoryName(product.category)}</span><span class="product-symbol" aria-hidden="true">${initial}</span></div>
        <h3>${product.name}</h3>
        <p class="product-pack-label">${text("demoPackLabel").replace("{kg}", String(product.packKg))}</p>
        <p class="product-demo-price"><span class="demo-sale-badge">${text("demoSaleLabel")}</span><span class="product-list-price">${text("demoPriceLabel")}: <s>${demoPriceFormatter.format(product.listPriceUsdPerKg)} ${text("demoPriceUnit")}</s></span><strong class="product-sale-price">${demoPriceFormatter.format(product.salePriceUsdPerKg)} ${text("demoPriceUnit")}</strong><span class="product-pack-total">${listPackPrice} → ${salePackPrice} / pack</span></p>
        <p>${product.nutrition}</p>
        <p class="product-use"><strong>${text("inKitchen")}</strong>${product.use}</p>
        <button class="add-product${selected ? " selected" : ""}" type="button" data-product="${product.name}" aria-pressed="${selected}">${selected ? text("inCart") : text("addToCart")}</button>
      </article>`;
    }).join("");
  }

  showMoreButton.parentElement.hidden = filtered.length <= shown.length;
  catalogGrid.querySelectorAll(".add-product").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.product;
      if (selectedProducts.has(name)) {
        selectedProducts.delete(name);
        cartQuantities.delete(name);
      } else {
        selectedProducts.add(name);
        cartQuantities.set(name, 1);
      }
      updateBuyerBrief();
      renderProducts();
    });
  });
}

function updateBuyerBrief() {
  selectedCount.textContent = String(selectedProducts.size);
  selectedPreview.textContent = selectedProducts.size
    ? [...selectedProducts].join(", ")
    : text("cartEmpty");
  clearSelectionButton.hidden = selectedProducts.size === 0;
  catalogCartBar.hidden = selectedProducts.size === 0;
  catalogCartCount.textContent = String(selectedProducts.size);
  renderCheckout();
}

function getCartTotals() {
  const cartProducts = products.filter((product) => selectedProducts.has(product.name));
  const listTotal = cartProducts.reduce((sum, product) => sum + product.listPriceUsdPerKg * product.packKg * (cartQuantities.get(product.name) || 1), 0);
  const saleSubtotal = cartProducts.reduce((sum, product) => sum + product.salePriceUsdPerKg * product.packKg * (cartQuantities.get(product.name) || 1), 0);
  const couponDiscount = activeDemoCoupon ? Math.round(saleSubtotal * 0.05 * 100) / 100 : 0;
  return {
    cartProducts,
    listTotal: Math.round(listTotal * 100) / 100,
    saleSubtotal: Math.round(saleSubtotal * 100) / 100,
    couponDiscount,
    total: Math.round((saleSubtotal - couponDiscount) * 100) / 100
  };
}

function renderCheckout() {
  const totals = getCartTotals();
  checkoutSubtotal.textContent = demoPriceFormatter.format(totals.saleSubtotal);
  checkoutCouponDiscount.textContent = `−${demoPriceFormatter.format(totals.couponDiscount)}`;
  document.querySelector("#checkout-total").textContent = demoPriceFormatter.format(totals.total);
  checkoutButton.disabled = totals.cartProducts.length === 0;
  checkoutMessage.textContent = "";

  if (!totals.cartProducts.length) {
    checkoutItems.innerHTML = `<p class="checkout-empty">${text("checkoutEmptyTitle")} ${text("checkoutEmptyCopy")} <a href="#catalog">${text("navCatalog")}</a></p>`;
  } else {
    checkoutItems.innerHTML = totals.cartProducts.map((product) => {
      const quantity = cartQuantities.get(product.name) || 1;
      const lineTotal = product.salePriceUsdPerKg * product.packKg * quantity;
      return `<article class="checkout-line">
        <div class="checkout-line-product"><strong>${product.name}</strong><small>${product.packKg} kg pack · ${demoPriceFormatter.format(product.listPriceUsdPerKg)}/kg regular · ${demoPriceFormatter.format(product.salePriceUsdPerKg)}/kg demo sale</small></div>
        <label><span>${text("checkoutQuantity")}</span><input type="number" min="1" max="1000" step="1" value="${quantity}" data-quantity="${product.name}" aria-label="${text("checkoutQuantity")}: ${product.name}"></label>
        <strong class="checkout-line-total">${demoPriceFormatter.format(lineTotal)}</strong>
        <button class="checkout-remove" type="button" data-remove="${product.name}">${text("checkoutRemove")}</button>
      </article>`;
    }).join("");
  }

  checkoutCouponStatus.textContent = activeDemoCoupon
    ? text("couponActive").replace("{code}", activeDemoCoupon.code).replace("{date}", formatDemoDate(activeDemoCoupon.expiresAt))
    : text("couponNone");
  if (!couponStorageAvailable) checkoutCouponStatus.textContent += ` ${text("couponStorageWarning")}`;
}

checkoutItems.addEventListener("change", (event) => {
  const input = event.target.closest("[data-quantity]");
  if (!input) return;
  const quantity = Number(input.value);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) {
    input.setCustomValidity("Enter a whole number of packs from 1 to 1,000.");
    input.reportValidity();
    input.setCustomValidity("");
    input.value = String(cartQuantities.get(input.dataset.quantity) || 1);
    return;
  }
  cartQuantities.set(input.dataset.quantity, quantity);
  renderCheckout();
});

checkoutItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  selectedProducts.delete(button.dataset.remove);
  cartQuantities.delete(button.dataset.remove);
  updateBuyerBrief();
  renderProducts();
});

checkoutButton.addEventListener("click", () => {
  if (!selectedProducts.size) {
    checkoutMessage.textContent = text("checkoutEmptyMessage");
    return;
  }
  const totals = getCartTotals();
  const usedCoupon = activeDemoCoupon;
  activeDemoCoupon = {
    code: `BF5-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000
  };
  saveDemoCoupon(activeDemoCoupon);
  renderCheckout();
  checkoutMessage.textContent = text("checkoutComplete")
    .replace("{listTotal}", demoPriceFormatter.format(totals.listTotal))
    .replace("{saleSubtotal}", demoPriceFormatter.format(totals.saleSubtotal))
    .replace("{couponDiscount}", demoPriceFormatter.format(usedCoupon ? totals.couponDiscount : 0))
    .replace("{total}", demoPriceFormatter.format(totals.total));
  checkoutMessage.textContent += ` ${text("couponEarned").replace("{code}", activeDemoCoupon.code).replace("{date}", formatDemoDate(activeDemoCoupon.expiresAt))}`;
  if (!couponStorageAvailable) checkoutMessage.textContent += ` ${text("couponStorageWarning")}`;
});

searchInput.addEventListener("input", () => {
  visibleLimit = pageSize;
  renderProducts();
});

categoryFilter.addEventListener("change", () => {
  activeCategory = categoryFilter.value;
  visibleLimit = pageSize;
  renderProducts();
});

priceSort.addEventListener("change", () => {
  activeSort = priceSort.value;
  visibleLimit = pageSize;
  renderProducts();
});

showMoreButton.addEventListener("click", () => {
  visibleLimit += pageSize;
  renderProducts();
});

clearSelectionButton.addEventListener("click", () => {
  selectedProducts.clear();
  cartQuantities.clear();
  updateBuyerBrief();
  renderProducts();
});

async function saveLead(payload) {
  const config = window.BIG_FARMER_CONFIG || {};
  if (!config.leadFunctionUrl || !config.publishableKey) {
    throw new Error(text("storageNotConfigured"));
  }

  let response;
  try {
    response = await fetch(config.leadFunctionUrl, {
      method: "POST",
      credentials: "omit",
      headers: {
        "Content-Type": "application/json",
        apikey: config.publishableKey,
        Authorization: `Bearer ${config.publishableKey}`
      },
      body: JSON.stringify(payload)
    });
  } catch {
    throw new Error(text("submitFailed"));
  }

  if (!response.ok) throw new Error(text("submitFailed"));
}

const accessGate = document.querySelector("#access-gate");
const accessForm = document.querySelector("#access-form");
const gateSubmit = document.querySelector("#gate-submit");
const gateStatus = document.querySelector("#gate-status");
const gateFields = [...accessForm.querySelectorAll("input[required], select[required]")];
const accessGrantedKey = "big-farmer-demo-access-granted";
let accessRemembered = false;

try {
  accessRemembered = localStorage.getItem(accessGrantedKey) === "true";
} catch {
  gateStatus.textContent = text("gateStorageUnavailable");
}

if (accessRemembered) {
  document.body.classList.remove("site-locked");
  accessGate.hidden = true;
}

gateSubmit.addEventListener("click", async () => {
  const invalidField = gateFields.find((field) => !field.checkValidity());
  if (invalidField) {
    invalidField.reportValidity();
    return;
  }

  gateSubmit.disabled = true;
  gateStatus.textContent = text("gateSubmitting");
  const payload = {
    formType: "access_request",
    fullName: document.querySelector("#gate-name").value.trim(),
    company: document.querySelector("#gate-company").value.trim(),
    workEmail: document.querySelector("#gate-email").value.trim(),
    countryOrDestination: document.querySelector("#gate-country").value.trim(),
    visitorType: document.querySelector("#gate-visitor-type").value,
    consent: document.querySelector("#gate-consent").checked,
    website: accessForm.querySelector('[name="website"]').value
  };

  try {
    await saveLead(payload);
    gateStatus.textContent = text("gateSuccess");
    const firstName = payload.fullName.split(/\s+/)[0];
    catalogFlowStatus.textContent = text("gateProductsWelcome").replace("{name}", firstName);
    catalogFlowStatus.hidden = false;
    try {
      localStorage.setItem(accessGrantedKey, "true");
    } catch {
      gateStatus.textContent = text("gateSavedNotRemembered");
    }
    accessForm.querySelectorAll("input, select").forEach((field) => {
      if (field.type === "checkbox") field.checked = false;
      else field.value = "";
    });
    document.body.classList.remove("site-locked");
    accessGate.hidden = true;
    window.location.hash = "#catalog";
  } catch (error) {
    gateStatus.textContent = error instanceof Error ? error.message : text("submitFailed");
    gateSubmit.disabled = false;
  }
});

document.querySelector("#buyer-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const buyerForm = event.currentTarget;
  const submitButton = buyerForm.querySelector('button[type="submit"]');
  const formData = new FormData(buyerForm);
  const payload = {
    formType: "buyer_inquiry",
    fullName: String(formData.get("name")).trim(),
    company: String(formData.get("company")).trim(),
    workEmail: String(formData.get("email")).trim(),
    countryOrDestination: String(formData.get("destination")).trim(),
    requirements: String(formData.get("requirements")).trim(),
    products: [...selectedProducts],
    consent: formData.get("consent") === "on",
    website: String(formData.get("website")).trim()
  };

  submitButton.disabled = true;
  formMessage.textContent = text("formSubmitting");
  try {
    await saveLead(payload);
    formMessage.textContent = text("formSuccess");
    buyerForm.reset();
    const firstName = payload.fullName.split(/\s+/)[0];
    catalogFlowStatus.textContent = text("catalogFlowMessage").replace("{name}", firstName);
    catalogFlowStatus.hidden = false;
    window.location.hash = "#catalog";
  } catch (error) {
    formMessage.textContent = error instanceof Error ? error.message : text("formError");
  } finally {
    submitButton.disabled = false;
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  primaryNav.classList.toggle("open", !expanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = String(new Date().getFullYear());
document.querySelector("#product-total").textContent = String(products.length);
populateFilters();
renderProductTypes();
renderProducts();
updateBuyerBrief();
document.querySelector("#language-switcher").addEventListener("change", (event) => {
  applyLanguage(event.currentTarget.value);
});
document.querySelector("#gate-language-switcher").addEventListener("change", (event) => {
  applyLanguage(event.currentTarget.value);
});
applyLanguage("en");

const assistantPanel = document.querySelector("#assistant-panel");
const assistantLauncher = document.querySelector("#assistant-launcher");
const assistantMessages = document.querySelector("#assistant-messages");
const assistantInput = document.querySelector("#assistant-input");

function setAssistantOpen(open) {
  assistantPanel.hidden = !open;
  assistantLauncher.setAttribute("aria-expanded", String(open));
  if (open) assistantInput.focus();
}

function addAssistantMessage(message, sender, links) {
  const bubble = document.createElement("p");
  bubble.className = `assistant-message assistant-message-${sender}`;
  bubble.textContent = message;
  assistantMessages.append(bubble);
  const actionLinks = Array.isArray(links) ? links : links ? [links] : [];
  actionLinks.forEach((link) => {
    const anchor = document.createElement("a");
    anchor.className = "assistant-result-link";
    anchor.href = link.href;
    anchor.textContent = link.label;
    if (link.external) {
      anchor.target = "_blank";
      anchor.rel = "noreferrer";
    } else {
      anchor.addEventListener("click", () => {
        if (link.addProduct) {
          selectedProducts.add(link.addProduct.name);
          cartQuantities.set(link.addProduct.name, 1);
          updateBuyerBrief();
          renderProducts();
        }
        if (link.query !== undefined) {
          searchInput.value = link.query;
          activeCategory = "all";
          categoryFilter.value = "all";
          visibleLimit = pageSize;
          renderProducts();
        }
        if (link.category) {
          activeCategory = link.category;
          categoryFilter.value = link.category;
          searchInput.value = "";
          visibleLimit = pageSize;
          renderProducts();
        }
        if (link.sort) {
          activeSort = link.sort;
          priceSort.value = link.sort;
          renderProducts();
        }
        if (link.href.startsWith("#")) {
          setAssistantOpen(false);
          assistantLauncher.focus();
          const target = document.querySelector(link.href);
          if (target) {
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      });
    }
    assistantMessages.append(anchor);
  });
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function normalizeText(value) {
  return value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/(\d)\s*kg\b/g, "$1 kg");
}

function findAssistantProducts(normalized) {
  const aliases = {
    apples: "apple", "pommes de terre": "potato", "pomme de terre": "potato", pommes: "apple", pomme: "apple", apfel: "apple",
    tomatoes: "tomato", tomate: "tomato", tomates: "tomato",
    carrots: "carrot", carotte: "carrot", karotte: "carrot",
    potatoes: "potato", kartoffel: "potato",
    epinard: "spinach", spinat: "spinach", fraise: "strawberry", erdbeere: "strawberry",
    concombre: "cucumber", gurke: "cucumber", raisin: "grape", traube: "grape"
  };
  const padded = ` ${normalized.replace(/[^a-z0-9]+/g, " ").trim()} `;
  const exactListings = products.filter((product) => {
    const listingName = normalizeText(product.name).replace(/[^a-z0-9]+/g, " ").trim();
    return padded.includes(` ${listingName} `);
  });
  if (exactListings.length) return exactListings;

  const alias = Object.keys(aliases)
    .sort((left, right) => right.length - left.length)
    .find((item) => padded.includes(` ${item} `));
  const canonical = alias ? aliases[alias] : "";
  const baseNames = [...new Set(baseProducts.map((product) => product.baseName))].sort((left, right) => right.length - left.length);
  const matchedName = baseNames.find((name) => {
    const normalizedName = normalizeText(name).replace(/[^a-z0-9]+/g, " ").trim();
    return (canonical && normalizedName === canonical) || padded.includes(` ${normalizedName} `);
  });
  if (!matchedName) return [];

  const packSize = normalized.match(/\b(1|2|5|10|20)\s*kg\b/);
  return products.filter((product) => product.baseName === matchedName && (!packSize || product.packKg === Number(packSize[1])));
}

function findAssistantProduct(normalized) {
  const matches = findAssistantProducts(normalized);
  if (!matches.length) return null;
  if (["cheap", "cheapest", "best value", "bulk", "large pack", "gros volume", "billig", "günstig"].some((term) => normalized.includes(term))) {
    return matches.reduce((best, product) => product.salePriceUsdPerKg < best.salePriceUsdPerKg ? product : best);
  }
  return matches.slice().sort((left, right) => left.packKg - right.packKg)[0];
}

const assistantRoutes = [
  { terms: ["farm inputs", "farm input", "inputs", "intrants agricoles", "betriebsmittel"], href: "farm-inputs.html", destinationKey: "assistantDestInputs", labelKey: "assistantViewFarmInputs" },
  { terms: ["buyer brief", "buyer enquiry", "buyer inquiry", "contact", "quote", "request a quote", "inquiry", "enquiry", "devis", "kontakt", "brief acheteur"], href: "#inquiry", destinationKey: "assistantDestBrief", labelKey: "assistantViewBuyerBrief" },
  { terms: ["harvest", "harvests", "récolte", "récoltes", "ernte"], href: "#harvests", destinationKey: "assistantDestHarvests", labelKey: "assistantViewHarvests" },
  { terms: ["machinery", "machine", "equipment", "field", "fields", "farm fields", "land", "farm life", "farm scale", "farmhouse", "farm house", "tractor", "gallery", "champs", "vie a la ferme", "tracteur", "felder", "maschinen", "traktor", "hof", "galerie"], href: "#farm-scale", destinationKey: "assistantDestFarmLife", labelKey: "assistantViewFarmLife" },
  { terms: ["buyer portal", "portail acheteurs", "portail", "einkäuferportal", "order documents", "shipment updates", "tracking", "bestellunterlagen", "sendungsverfolgung"], href: "#farm-experience", destinationKey: "assistantDestPortal", labelKey: "assistantViewPortal" },
  { terms: ["farm tour", "tour", "tours", "experience", "visite", "rundgang"], href: "#farm-experience", destinationKey: "assistantDestTour", labelKey: "assistantViewTour" },
  { terms: ["team", "people", "worker", "workers", "staff", "employees", "equipe", "équipe", "personal"], href: "#farm-team", destinationKey: "assistantDestTeam", labelKey: "assistantViewTeam" },
  { terms: ["region", "regions", "market", "markets", "regionen", "région", "régions"], href: "#markets", destinationKey: "assistantDestRegions", labelKey: "assistantViewRegions" },
  { terms: ["operation", "operations", "farm work", "betriebsablauf"], href: "#operations", destinationKey: "assistantDestOperations", labelKey: "assistantViewOperations" },
  { terms: ["careers", "jobs", "grower", "growers", "supplier", "suppliers", "career", "stellenangebot"], href: "#opportunities", destinationKey: "assistantDestOpportunities", labelKey: "assistantViewOpportunities" },
  { terms: ["membership", "member", "adhesion", "mitgliedschaft"], href: "#membership", destinationKey: "assistantDestMembership", labelKey: "assistantViewMembership" },
  { terms: ["privacy", "privacy notice", "datenschutz", "confidentialite"], href: "privacy.html", destinationKey: "assistantDestPrivacy", labelKey: "assistantViewPrivacy" },
  { terms: ["home page", "homepage", "back to top", "start page", "accueil", "startseite", "zur startseite"], href: "#home", destinationKey: "assistantDestHome", labelKey: "assistantViewHome" },
  { terms: ["about", "our story", "concept", "a propos", "über uns"], href: "#about", destinationKey: "assistantDestAbout", labelKey: "assistantViewAbout" }
];

function assistantAction(question) {
  const normalized = normalizeText(question);
  const padded = ` ${normalized.replace(/[^a-z0-9]+/g, " ").trim()} `;
  const route = assistantRoutes.find((item) => item.terms.some((term) => {
    const normalizedTerm = normalizeText(term).replace(/[^a-z0-9]+/g, " ").trim();
    return padded.includes(` ${normalizedTerm} `);
  }));
  if (route) return { type: "route", route };

  const mentionsCoupon = ["coupon", "coupons", "loyalty", "reward", "rabattcode", "gutschein"].some((term) => normalized.includes(term));
  if (mentionsCoupon) return { type: "couponStatus" };

  const wantsClear = ["clear cart", "clear the cart", "clear my cart", "empty cart", "empty the cart", "empty my cart", "empty basket", "clear basket", "clear my basket", "remove all items from cart", "vider le panier", "vider panier", "panier vide", "warenkorb leeren"].some((term) => normalized.includes(term));
  if (wantsClear) return { type: "clearCart" };

  const matches = findAssistantProducts(normalized);
  const product = findAssistantProduct(normalized);
  const isQuestionOrNegated = ["how do i ", "how can i ", "how do you ", "how to ", "do not ", "don t ", "never ", "should i "].some((term) => padded.includes(term));
  const wantsAdd = !isQuestionOrNegated && ["add ", "put ", "include ", "ajouter ", "ajoute ", "mets ", "hinzufugen ", "hinzufügen "].some((term) => normalized.includes(term));
  const wantsRemove = !isQuestionOrNegated && ["remove ", "delete ", "take out ", "retirer ", "enlever ", "supprimer ", "entferne ", "entfernen "].some((term) => normalized.includes(term));
  if (wantsAdd) {
    const quantityMatch = normalized.match(/(?:add|put|include|ajouter|ajoute|mets|hinzufugen|hinzufügen)\s+(\d{1,4})\s+(?:(?:packs?|units?|colis|packungen|stuck|stueck)\s+)?/);
    if (quantityMatch && Number(quantityMatch[1]) > 1000) return { type: "quantityLimit" };
    return product ? { type: "addProduct", product, quantity: quantityMatch ? Number(quantityMatch[1]) : 1 } : { type: "productNotFound" };
  }
  if (wantsRemove) return matches.length ? { type: "removeProducts", products: matches, name: matches[0].baseName } : { type: "productNotFound" };

  const mentionsCheckout = ["checkout", "check out", "demo kasse", "kasse", "paiement", "cart", "basket", "panier", "warenkorb"].some((term) => normalized.includes(term));
  if (mentionsCheckout) return { type: "checkout" };

  const mentionsPrice = ["price", "cost", "how much", "cheapest", "best value", "sale", "discount", "regular", "prix", "combien", "cout", "preis", "kosten", "billig", "günstig"].some((term) => normalized.includes(term));
  if (matches.length && mentionsPrice) return { type: "price", product, matches };

  const mentionsDeals = ["deal", "deals", "sale", "discount", "offer", "promo", "promotion", "rabatt", "angebot", "promotion"].some((term) => normalized.includes(term));
  if (mentionsDeals) return { type: "deals" };

  const mentionsProducts = ["product", "products", "catalog", "browse", "show", "search", "find", "list", "produit", "produits", "catalogue", "afficher", "chercher", "suchen", "produkte", "zeigen", "anzeigen"].some((term) => normalized.includes(term));
  const group = productGroups.find((item) => [item.category, text(categoryTranslationKeys[item.category])]
    .some((label) => padded.includes(` ${normalizeText(label).replace(/[^a-z0-9]+/g, " ").trim()} `)));
  if (group && mentionsProducts) return { type: "category", group };
  if (mentionsProducts && !matches.length) return { type: "catalog" };
  if (matches.length && mentionsProducts) return { type: "showProduct", product: matches[0], matches };

  if (["products", "catalog", "catalogue", "produits", "produkte", "angebote"].some((term) => normalized.includes(term))) {
    return { type: "catalog" };
  }
  return null;
}

function assistantLink(href, label, options) {
  return { href, label, external: false, ...(options || {}) };
}

function performAssistantAction(action) {
  if (action.type === "catalog") {
    searchInput.value = "";
    activeCategory = "all";
    activeSort = "sale-low";
    priceSort.value = activeSort;
    renderProducts();
    return { message: text("assistantOpenProducts"), links: [assistantLink("#catalog", text("assistantViewCatalog"), { query: "", sort: "sale-low" })] };
  }
  if (action.type === "checkout") {
    return { message: text("assistantOpenCheckout"), links: [assistantLink("#checkout", text("assistantViewCart"))] };
  }
  if (action.type === "route") {
    const destination = text(action.route.destinationKey);
    return {
      message: text("assistantRouteReply").replace("{destination}", destination),
      links: [assistantLink(action.route.href, text(action.route.labelKey))]
    };
  }
  if (action.type === "productNotFound") {
    return { message: text("assistantCannotFind"), links: [assistantLink("#catalog", text("assistantViewCatalog"), { query: "" })] };
  }
  if (action.type === "quantityLimit") return { message: text("assistantQuantityLimit") };
  if (action.type === "category") {
    searchInput.value = "";
    activeCategory = action.group.category;
    categoryFilter.value = action.group.category;
    visibleLimit = pageSize;
    renderProducts();
    return {
      message: text("assistantShowingCategory").replace("{name}", categoryName(action.group.category)),
      links: [assistantLink("#catalog", text("assistantViewCatalog"), { category: action.group.category })]
    };
  }
  if (action.type === "showProduct") {
    searchInput.value = action.product.baseName;
    activeCategory = "all";
    categoryFilter.value = "all";
    visibleLimit = pageSize;
    renderProducts();
    return {
      message: `${text("assistantShowingProduct").replace("{name}", action.product.baseName).replace("{count}", String(action.matches.length))} ${text("assistantProductInfo").replace("{nutrition}", action.product.nutrition).replace("{use}", action.product.use)}`,
      links: [assistantLink("#catalog", text("assistantViewCatalog"), { query: action.product.baseName })]
    };
  }
  if (action.type === "addProduct") {
    selectedProducts.add(action.product.name);
    cartQuantities.set(action.product.name, action.quantity || cartQuantities.get(action.product.name) || 1);
    updateBuyerBrief();
    renderProducts();
    return {
      message: text("assistantAddedProduct")
        .replace("{quantity}", String(action.quantity || 1))
        .replace("{name}", action.product.name)
        .replace("{price}", demoPriceFormatter.format(action.product.salePriceUsdPerKg))
        .replace("{kg}", String(action.product.packKg)),
      links: [assistantLink("#checkout", text("assistantViewCart"))]
    };
  }
  if (action.type === "removeProducts") {
    const matchingCartItems = action.products.filter((product) => selectedProducts.has(product.name));
    if (!matchingCartItems.length) return { message: text("assistantNotInCart").replace("{name}", action.name) };
    matchingCartItems.forEach((product) => {
      selectedProducts.delete(product.name);
      cartQuantities.delete(product.name);
    });
    updateBuyerBrief();
    renderProducts();
    return {
      message: text("assistantRemovedProduct").replace("{name}", action.name),
      links: [assistantLink("#checkout", text("assistantViewCart"))]
    };
  }
  if (action.type === "clearCart") {
    selectedProducts.clear();
    cartQuantities.clear();
    updateBuyerBrief();
    renderProducts();
    return { message: text("assistantClearedCart"), links: [assistantLink("#checkout", text("assistantViewCart"))] };
  }
  if (action.type === "deals") {
    searchInput.value = "";
    activeCategory = "all";
    activeSort = "sale-low";
    priceSort.value = activeSort;
    visibleLimit = pageSize;
    renderProducts();
    return { message: text("assistantDealsReply"), links: [assistantLink("#catalog", text("assistantViewCatalog"), { query: "", sort: "sale-low" })] };
  }
  if (action.type === "price") {
    const product = action.product;
    const listPack = demoPriceFormatter.format(product.listPriceUsdPerKg * product.packKg);
    const salePack = demoPriceFormatter.format(product.salePriceUsdPerKg * product.packKg);
    const message = text("assistantPriceReply")
      .replace("{name}", product.baseName)
      .replace("{kg}", String(product.packKg))
      .replace("{list}", demoPriceFormatter.format(product.listPriceUsdPerKg))
      .replace("{sale}", demoPriceFormatter.format(product.salePriceUsdPerKg))
      .replace("{listPack}", listPack)
      .replace("{salePack}", salePack);
    const upsell = action.matches.reduce((best, item) => item.salePriceUsdPerKg < best.salePriceUsdPerKg ? item : best);
    const links = [assistantLink("#catalog", text("assistantViewCatalog"), { query: product.baseName })];
    if (upsell.packKg > product.packKg) {
      links.push(assistantLink("#checkout", `${text("assistantAddSuggested")} · ${upsell.packKg} kg`, { addProduct: upsell }));
    }
    return {
      message: `${message} ${text("assistantUpsellReply").replace("{kg}", String(upsell.packKg)).replace("{price}", demoPriceFormatter.format(upsell.salePriceUsdPerKg))}`,
      links
    };
  }
  if (action.type === "couponStatus") {
    const status = activeDemoCoupon
      ? text("couponActive").replace("{code}", activeDemoCoupon.code).replace("{date}", formatDemoDate(activeDemoCoupon.expiresAt))
      : text("couponNone");
    return { message: text("assistantCouponReply").replace("{status}", status), links: [assistantLink("#checkout", text("assistantViewCart"))] };
  }
  return { message: text("replyFallback"), links: [assistantLink("#catalog", text("assistantViewCatalog"), { query: "" })] };
}

function answerAssistant(question) {
  const normalized = normalizeText(question);
  if (["help", "what can you do", "how do you work", "aide", "was kannst du", "hilfe"].some((term) => normalized.includes(term))) {
    return { message: text("assistantHelp") };
  }
  const action = assistantAction(question);
  if (action) return performAssistantAction(action);
  const storageTerms = ["storage", "store", "preserv", "fresh", "refriger", "freeze", "conservation", "conserver", "frais", "stockage", "lager", "aufbewahr", "frisch", "einfrier"];
  if (storageTerms.some((term) => normalized.includes(term))) {
    return { message: text("replyStorage"), links: [{ href: "https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely", label: text("fdaGuide"), external: true }] };
  }
  const matches = findAssistantProducts(normalized);
  const asksAvailability = ["available", "availability", "in stock", "stock", "disponible", "verfugbar"].some((term) => normalized.includes(term));
  if (asksAvailability) {
    const name = matches.length ? matches[0].baseName : question.trim();
    return {
      message: text("assistantAvailabilityReply").replace("{name}", name),
      links: matches.length
        ? [assistantLink("#catalog", text("assistantViewCatalog"), { query: name })]
        : [assistantLink("#inquiry", text("assistantViewBuyerBrief"))]
    };
  }
  if (matches.length) {
    const hasPriceIntent = ["price", "cost", "how much", "cheap", "sale", "discount", "regular", "prix", "combien", "cout", "preis", "kosten", "billig", "günstig"].some((term) => normalized.includes(term));
    return performAssistantAction({ type: hasPriceIntent ? "price" : "showProduct", product: findAssistantProduct(normalized), matches });
  }
  return {
    message: text("replyFallback"),
    links: [
      assistantLink("#catalog", text("assistantViewCatalog"), { query: "" }),
      assistantLink("#inquiry", text("assistantViewBuyerBrief"))
    ]
  };
}

function submitAssistantQuestion(question) {
  const value = question.trim();
  if (!value) return;
  addAssistantMessage(value, "user");
  const reply = answerAssistant(value);
  addAssistantMessage(reply.message, "bot", reply.links || reply.link);
  assistantInput.value = "";
}

assistantLauncher.addEventListener("click", () => setAssistantOpen(assistantPanel.hidden));
document.querySelector("#open-assistant").addEventListener("click", () => setAssistantOpen(true));
document.querySelector("#close-assistant").addEventListener("click", () => {
  setAssistantOpen(false);
  assistantLauncher.focus();
});
document.querySelector("#assistant-form").addEventListener("submit", (event) => {
  event.preventDefault();
  submitAssistantQuestion(assistantInput.value);
});
document.querySelectorAll("[data-assistant-prompt]").forEach((button) => {
  button.addEventListener("click", () => {
    const prompts = {
        storage: currentLanguage === "fr" ? "Conseils de conservation" : currentLanguage === "de" ? "Lagerungstipps" : "Storage tips",
        catalog: currentLanguage === "fr" ? "Voir les promos démo" : currentLanguage === "de" ? "Demo-Angebote ansehen" : "Browse sample deals",
        cart: currentLanguage === "fr" ? "Voir mon panier" : currentLanguage === "de" ? "Warenkorb prüfen" : "Review my cart",
        inputs: currentLanguage === "fr" ? "Ouvrir les intrants agricoles" : currentLanguage === "de" ? "Betriebsmittel öffnen" : "Open farm inputs"
    };
    submitAssistantQuestion(prompts[button.dataset.assistantPrompt]);
  });
});

const imageViewer = document.querySelector("#image-viewer");
const imageViewerImage = document.querySelector("#image-viewer-image");
const imageViewerCaption = document.querySelector("#image-viewer-caption");
let lastViewedImage = null;

document.querySelectorAll("main img").forEach((image) => {
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-haspopup", "dialog");
  image.setAttribute("aria-label", `View full-size image: ${image.alt || "Farm image"}`);
});

function openImageViewer(image) {
  if (!image || image === imageViewerImage) return;
  lastViewedImage = image;
  imageViewerImage.src = image.currentSrc || image.src;
  imageViewerImage.alt = image.alt || "Farm image";
  imageViewerCaption.textContent = image.alt || "Farm image";
  imageViewer.showModal();
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const image = event.target.closest("main img");
  if (!image) return;
  event.preventDefault();
  event.stopPropagation();
  openImageViewer(image);
}, true);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && imageViewer.open) {
    imageViewer.close();
    return;
  }
  if (event.target instanceof HTMLImageElement && event.target.matches("main img[role='button']") && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openImageViewer(event.target);
  }
});

document.querySelector("#image-viewer-close").addEventListener("click", () => imageViewer.close());
imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) imageViewer.close();
});
imageViewer.addEventListener("close", () => {
  if (lastViewedImage) lastViewedImage.focus();
});
