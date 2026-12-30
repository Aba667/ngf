// =========================================
// CATALOGUE PRODUITS VICTORINOX
// =========================================
// Numéro WhatsApp dédié aux achats
const WHATSAPP_ACHAT = "221784297085";

const catalogueProduits = {
    suisses: [
        {
            nom: "Victorinox SwissChamp",
            reference: "1.6795",
            prix: "60 000 FCFA",
            images: [
                "photos/swisschamp.jpg",
                "photos/swisschamp-detail-1.jpg",
                "photos/swisschamp-detail-2.jpg"
            ],
            description: "Lorsque vous entendez parler du couteau suisse, il y a fort à parier que vous pensiez d’abord à notre légendaire couteau d’officier original. Désormais, la légende se poursuit avec le couteau de poche SwissChamp. C’est le couteau de poche par excellence, avec non moins de 33 fonctions pour des possibilités illimitées. Où que vous soyez, quelles que soient les circonstances, tout peut s’arranger avec le SwissChamp.",
            caracteristiques: [
                "33 fonctions",
                "Couteau de poche de taille moyenne",
                "Outils polyvalents pour toutes les situations",
                "Fabrication suisse Victorinox"
            ]
        },
        {
            nom: "Victorinox Handyman",
            reference: "1.3773",
            prix: "45 000 FCFA",
            images: [
                "photos/handyman.jpg",
                "photos/handyman-detail-1.jpg"
            ],
            description: "Lorsque vous entendez parler du couteau suisse, il y a fort à parier que vous pensiez d’abord à notre légendaire couteau d’officier original. Désormais, la légende se poursuit avec le couteau de poche Handyman. Si vous êtes bricoleur, vous savez que vos talents peuvent être mis à contribution à n’importe quel moment, où que vous soyez. Alors que ce soit pour les loisirs ou les travaux, gardez toujours votre Handyman à portée de main. Ses 24 fonctions vous permettent d’affronter toutes les situations.",
            caracteristiques: [
                "24 fonctions",
                "Couteau de poche de taille moyenne",
                "Outils pour les loisirs et les travaux",
                "Fabrication suisse Victorinox"
            ]
        },
        {
            nom: "Victorinox Compact Red",
            reference: "1.3405",
            prix: "15 000 FCFA",
            images: [
                "photos/compact-red.jpg",
                "photos/compact-red-detail-1.jpg"
            ],
            description: "Votre couteau d’officier en poche, vous êtes à la tête de plus d’un siècle de tradition Victorinox. Et c’est dans la continuité de ce savoir-faire unique que nous avons développé le couteau de poche Compact. Ce couteau de poche à la fois petit et léger vous surprendra par ses 15 fonctions. Avec le Compact en poche, vous serez prêt à affronter toutes les aventures du quotidien.",
            caracteristiques: [
                "15 fonctions",
                "Couteau de poche compact et léger",
                "Ciseaux de précision",
                "Crochet multi-usages",
                "Outils essentiels du quotidien"
            ]
        },
        {
            nom: "Victorinox Climber Black",
            reference: "1.3703.3",
            prix: "20 000 FCFA",
            image: "photos/climber-black.jpg",
            description: "Avec 14 fonctions, parmi lesquelles des ciseaux de précision et un tire-bouchon très pratique, le couteau Climber de Victorinox se distingue par sa polyvalence et son design compact. Chaque outil est fabriqué avec toute la précision suisse pour venir à bout des bricolages du quotidien et des imprévus de la vie. Abordez chaque journée avec l’assurance d’être préparé(e) et prêt(e) à savourer de petites victoires en toutes circonstances.",
            caracteristiques: [
                "Grande lame et petite lame",
                "Tire-bouchon",
                "Ouvre-boîtes et tournevis 3 mm",
                "Décapsuleur, tournevis 6 mm et dénudeur de fils électriques",
                "Poinçon alésoir",
                "Ciseaux",
                "Crochet multi-usages",
                "Anneau, pincettes et cure-dents"
            ]
        },
        {
            nom: "Couteau de l’armée suisse",
            reference: "0.8461.MWCH",
            prix: "25 000 FCFA",
            images: [
                "photos/armee-suisse.jpg",
                "photos/armee-suisse-detail-1.jpg",
                "photos/armee-suisse-detail-2.jpg"
            ],
            description: "Depuis plus d’un siècle, les soldats de l’armée suisse sont équipés de couteaux de poche Victorinox. La version actuelle de ce couteau est plus robuste, légère et fonctionnelle que jamais. Avec ses 10 fonctions et ses côtes bi-matière antidérapantes, ce couteau de poche de 111 millimètres est prêt à relever bien des défis. Un couteau pour toute une vie !",
            caracteristiques: [
                "Grande lame à tranchant denté",
                "Ouvre-boîtes et tournevis 3 mm",
                "Décapsuleur blocable et tournevis 7 mm",
                "Dénudeur de fils électriques",
                "Poinçon alésoir",
                "Scie à bois",
                "Tournevis Phillips 1/2",
                "Anneau porte-clés"
            ]
        },
        {
            nom: "Victorinox SwissTool Spirit XC Plus",
            reference: "3.0239.L",
            prix: "100 000 FCFA",
            images: [
                "photos/swisstool-spirit-xc-plus.jpg",
                "photos/swisstool-spirit-xc-plus-detail-1.jpg",
                "photos/swisstool-spirit-xc-plus-detail-2.jpg",
                "photos/swisstool-spirit-xc-plus-detail-3.jpg",
                "photos/swisstool-spirit-xc-plus-detail-4.jpg"
            ],
            description: "Le Victorinox SwissTool Spirit XC Plus est le petit frère du SwissTool. Le Spirit offre 38 fonctions. La pince multifonction est entièrement faite en acier inoxydable poli. Le Spirit est livré dans un étui en cuir avec boucle ceinture. La fermeture velcro est très facile à utiliser. De quoi ranger et transporter cette pince multifonction en toute facilité. Les pinces multifonction Victorinox sont très pratiques car tous leurs outils sont accessibles sans avoir à ouvrir la pince. Une fois ouverts, tous les outils sont maintenus dans cette position par un mécanisme de verrouillage parfaitement ajusté.",
            caracteristiques: [
                "38 fonctions",
                "Pince multifonction en acier inoxydable poli",
                "Outils accessibles sans ouvrir la pince",
                "Mécanisme de verrouillage ajusté",
                "Étui en cuir avec boucle de ceinture",
                "Clé à cliquet incluse"
            ]
        },
        {
            nom: "Victorinox Evolution 11 Red",
            reference: "2.4803.E",
            prix: "18 000 FCFA",
            images: [
                "photos/evolution-11-red.jpg",
                "photos/evolution-11-red-detail-1.jpg",
                "photos/evolution-11-red-detail-2.jpg"
            ],
            description: "Les couteaux de poche de la série Evolution ont tous les outils dont vous avez besoin pour vos aventures quotidiennes. Les outils sont organisés entre les plaquettes spécialement formées. Les plaquettes de manche sont conçues de sorte à offrir une prise en main adhérente et stable. Ce couteau est très facile, sûr et agréable à utiliser. Travaillez rapidement et facilement avec ce petit outil polyvalent que vous emportez toujours avec vous.",
            caracteristiques: [
                "Couteau de poche moyen",
                "Manche ergonomique et adhérent",
                "Outils organisés entre les plaquettes",
                "Prise en main stable et sûre",
                "Conçu pour les aventures quotidiennes"
            ]
        },
        {
            nom: "Victorinox Rescue Tool, LUM Yellow",
            reference: "0.8623.MWN",
            prix: "Prix sur demande",
            images: [
                "photos/rescue-tool.jpg",
                "photos/rescue-tool-detail-1.jpg",
                "photos/rescue-tool-detail-2.jpg"
            ],
            video: "photos/rescue-tool-demo.mp4",
            description: "Nous avons collaboré pendant plusieurs années avec des sauveteurs professionnels pour mettre au point le couteau de poche Rescue Tool. Il est équipé d’un coupe-ceinture, d’un brise-vitre et d’une scie pour découper le verre feuilleté des pare-brise. Il est fourni dans un étui en nylon et tous ses outils sont spécialement conçus pour convenir aussi bien aux droitiers qu’aux gauchers. C’est le couteau dont on souhaite ne jamais avoir besoin. Mais, lorsque chaque seconde compte, vous pouvez compter sur le Rescue Tool.",
            caracteristiques: [
                "Grande lame à tranchant denté",
                "Décapsuleur blocable",
                "Dénudeur de fils électriques",
                "Tournevis 7 mm et tournevis Phillips 1/2",
                "Poinçon alésoir",
                "Coupe-ceinture",
                "Scie à verre feuilleté",
                "Brise-vitre",
                "Anneau, pincettes, cure-dents et cordon"
            ]
        },
        {
            nom: "Victorinox Pioneer Alox",
            reference: "0.8201.26",
            prix: "30 000 FCFA",
            images: [
                "photos/pioneer-alox.jpg",
                "photos/pioneer-alox-detail-1.jpg"
            ],
            description: "Pour innover, il vous faut les bons outils. Le couteau Pioneer est l’outil idéal. Inspiré du couteau de soldat classique, cet outil multifonction élégant concentre toutes ses fonctions entre deux plaquettes Alox robustes. Agréable à utiliser, il procure une satisfaction encore plus grande une fois la tâche accomplie.",
            caracteristiques: [
                "Plaquettes Alox robustes",
                "Grande lame",
                "Ouvre-boîtes et décapsuleur",
                "Tournevis et poinçon",
                "Anneau porte-clés"
            ]
        },
        {
            nom: "Victorinox Pioneer X Alox, Édition Limitée 2019",
            reference: "0.8201.L19",
            prix: "Prix sur demande",
            image: "photos/pioneer-x-gold-2019.jpg",
            images: [
                "photos/pioneer-x-gold-2019.jpg",
                "photos/pioneer-x-gold-2019-collection.jpg"
            ],
            description: "Le Pioneer X est le tout premier couteau suisse de la série Pioneer à être équipé d'une paire de ciseaux de précision. Parfaits pour ouvrir des colis, couper des ficelles, détacher des articles et bien plus encore. Un outil supplémentaire pour un couteau de poche déjà très complet, avec une lame en acier polyvalente, un poinçon alésoir aiguisé et de nombreuses autres fonctions. Il conserve également le design intemporel, l'exceptionnelle résistance et la prise en main qui ont fait son succès.",
            caracteristiques: [
                "Ciseaux de précision",
                "Lame en acier polyvalente",
                "Poinçon alésoir aiguisé",
                "Plaquettes Alox robustes et résistantes",
                "Édition limitée 2019 · Fabriqué en Suisse"
            ]
        },
        {
            nom: "Victorinox Forester Red — Alpineer Grip",
            reference: "0.8321.MWC",
            prix: "25 000 FCFA",
            image: "photos/forester-grip-red-main.jpg",
            images: [
                "photos/forester-grip-red-main.jpg",
                "photos/forester-grip-red-detail.jpg"
            ],
            description: "Le Victorinox Alpineer Grip 0.8321.MWC est un couteau suisse simple conçu pour les randonneurs et les alpinistes. Son poids de seulement 75 grammes le rend très agréable à porter. L’Alpineer dispose d’une lame très aiguisée qui s’ouvre d’une seule main. Il contient également un tire-bouchon et offre ainsi tout ce dont vous avez besoin. Parfait pour un pique-nique ou une soirée autour d’un feu de camp. Cette version Grip est équipée de coques extra-adhérentes, légèrement plus caoutchouteuses que celles de l’Alpinist standard.",
            caracteristiques: [
                "Lame à ouverture à une main",
                "Tire-bouchon",
                "Coques Grip rouges et noires extra-adhérentes",
                "Poids : 75 g",
                "Conçu pour la randonnée et l’alpinisme"
            ]
        },
        {
            nom: "Victorinox Hunter XT",
            reference: "0.8341.MC9",
            prix: "35 000 FCFA",
            image: "photos/hunter-xt-main.jpg",
            images: [
                "photos/hunter-xt-main.jpg",
                "photos/hunter-xt-detail-1.jpg",
                "photos/hunter-xt-detail-2.jpg"
            ],
            description: "Le couteau de poche Hunter a été spécialement conçu pour accompagner les chasseurs et les passionnés de plein air. Les trous ovales pour le pouce sur chaque lame permettent une ouverture à une main, tandis que le revêtement bi-composant des plaquettes assure une excellente prise en main. Grâce à la forme incurvée et à la pointe arrondie de sa lame spéciale à éviscérer, le gibier peut être préparé rapidement et facilement directement sur le terrain. Il établit une nouvelle référence en matière de couteaux de chasse.",
            caracteristiques: [
                "Grand couteau de poche à manche bi-composant",
                "Lames à ouverture à une main",
                "Lame spéciale à éviscérer à pointe arrondie",
                "Plaquettes bi-composant pour une prise en main sûre",
                "Conçu pour la chasse et les activités de plein air"
            ]
        },
        {
            nom: "Victorinox Coffret cadeau DUO",
            reference: "1.8802",
            prix: "70 000 FCFA",
            image: "photos/duo-1.8802.jpg",
            images: [
                "photos/duo-1.8802.jpg",
                "photos/duo-1.8802-detail.jpg"
            ],
            description: "Les couteaux suisses Victorinox sont réputés dans le monde entier depuis plus de 120 ans pour leur polyvalence. Le coffret cadeau DUO 1.8802 réunit deux couteaux suisses dans une présentation élégante. Les lames et les outils sont fabriqués avec la précision suisse qui a fait la réputation de la marque. Personnalisables avec le logo de votre entreprise, ils constituent un cadeau raffiné pour vos proches, vos collaborateurs et vos partenaires.",
            caracteristiques: [
                "Coffret cadeau DUO",
                "Deux couteaux suisses Victorinox",
                "Outils polyvalents pour le quotidien",
                "Présentation cadeau élégante",
                "Personnalisation avec logo sur demande"
            ]
        },
        {
            nom: "Victorinox Hercules Red",
            reference: "0.9043",
            prix: "36 000 FCFA",
            image: "photos/hercules-red.jpg",
            images: [
                "photos/hercules-red.jpg",
                "photos/hercules-red-detail.jpg"
            ],
            description: "Le couteau suisse Hercules est une véritable bête de travail. Avec 19 fonctionnalités réparties sur 12 pièces, il réunit les outils du parfait bricoleur : tournevis cruciformes, pince multifonctions avec serre-cosses et scie à bois. Sa grande lame en acier inoxydable se verrouille pour travailler avec précision et sécurité.",
            caracteristiques: [
                "19 fonctionnalités sur 12 pièces",
                "Grande lame en acier inoxydable blocable",
                "Pince multifonctions avec serre-cosses",
                "Deux tournevis cruciformes et scie à bois",
                "Tire-bouchon, ouvre-boîtes, décapsuleur et poinçon"
            ]
        },
        {
            nom: "Victorinox Hunter XS Grip Orange / Noir",
            reference: "0.8331.MC9",
            prix: "25 000 FCFA",
            image: "photos/hunter-xs-0.8331.MC9.jpg",
            images: [
                "photos/hunter-xs-0.8331.MC9.jpg",
                "photos/hunter-xs-0.8331.MC9-detail.jpg"
            ],
            description: "Le Victorinox Hunter XS Grip est un couteau suisse compact conçu pour la chasse et les activités de plein air. Son manche orange et noir offre une prise en main sûre, tandis que sa lame verrouillable et ses outils essentiels restent accessibles lorsque chaque geste compte.",
            caracteristiques: [
                "5 fonctions",
                "Lame verrouillable",
                "Ouverture pratique à une main",
                "Manche Grip orange et noir antidérapant",
                "Conçu pour la chasse et les activités outdoor"
            ]
        },
        {
            nom: "Victorinox SwissTool",
            reference: "3.0323.N",
            prix: "79 000 FCFA",
            image: "photos/outil-suisse.jpg",
            images: [
                "photos/outil-suisse.jpg",
                "photos/outil-suisse-detail.jpg"
            ],
            description: "Toute la fonctionnalité d’une boîte à outils dans un format léger et compact. Avec 26 fonctions et des outils de verrouillage, le Victorinox SwissTool vous accompagne à la maison, au bureau ou en pleine nature pour accomplir vos tâches rapidement et avec précision.",
            caracteristiques: [
                "26 fonctions intégrées",
                "Outils multifonctions verrouillables",
                "Construction robuste en acier inoxydable",
                "Format compact et léger",
                "Étui de transport inclus"
            ]
        },
        {
            nom: "Victorinox Classic SD Rouge",
            reference: "0.6223",
            prix: "13 000 FCFA",
            image: "photos/0.6223.jpg",
            description: "Le Classic SD est le plus petit couteau suisse emblématique de Victorinox. Compact, léger et pratique, il se glisse facilement dans une poche, un sac ou sur un porte-clés pour vous accompagner partout.",
            caracteristiques: [
                "7 fonctions essentielles",
                "Petite lame en acier inoxydable",
                "Ciseaux de précision",
                "Lime à ongles",
                "Tournevis 2,5 mm",
                "Pincette",
                "Cure-dents",
                "Anneau porte-clés"
            ],
            dimensions: "Longueur 58 mm · Poids 21 g · Fabriqué en Suisse"
        },
        {
            nom: "Victorinox Classic SD Bleu",
            reference: "0.6223.2",
            prix: "13 000 FCFA",
            image: "photos/0.6223.2.jpg",
            description: "Le Classic SD est le plus petit couteau suisse emblématique de Victorinox. Compact, léger et pratique, il se glisse facilement dans une poche, un sac ou sur un porte-clés pour vous accompagner partout.",
            caracteristiques: [
                "7 fonctions essentielles",
                "Petite lame en acier inoxydable",
                "Ciseaux de précision",
                "Lime à ongles",
                "Tournevis 2,5 mm",
                "Pincette",
                "Cure-dents",
                "Anneau porte-clés"
            ],
            dimensions: "Longueur 58 mm · Poids 21 g · Fabriqué en Suisse"
        },
        {
            nom: "Victorinox Classic SD Noir",
            reference: "0.6223.3",
            prix: "13 000 FCFA",
            image: "photos/0.6223.3.jpg",
            description: "Le Classic SD est le plus petit couteau suisse emblématique de Victorinox. Compact, léger et pratique, il se glisse facilement dans une poche, un sac ou sur un porte-clés pour vous accompagner partout.",
            caracteristiques: [
                "7 fonctions essentielles",
                "Petite lame en acier inoxydable",
                "Ciseaux de précision",
                "Lime à ongles",
                "Tournevis 2,5 mm",
                "Pincette",
                "Cure-dents",
                "Anneau porte-clés"
            ],
            dimensions: "Longueur 58 mm · Poids 21 g · Fabriqué en Suisse"
        },
        {
            nom: "Victorinox Spartan Transparent Rouge",
            reference: "1.3603.T",
            prix: "20 000 FCFA",
            image: "photos/1.3603.T.jpg",
            description: "Le Spartan est l'un des couteaux suisses les plus emblématiques de Victorinox. Compact, léger et polyvalent, il réunit les outils essentiels pour vous accompagner au quotidien, en voyage ou lors de vos activités de plein air.",
            caracteristiques: [
                "Grande lame",
                "Petite lame",
                "Tire-bouchon",
                "Ouvre-boîtes",
                "Petit tournevis",
                "Décapsuleur",
                "Grand tournevis",
                "Dénudeur de fil électrique",
                "Poinçon / alène",
                "Anneau porte-clés"
            ],
            dimensions: "Longueur 91 mm · Poids ~59 g · Fabriqué en Suisse · Côtes transparentes élégantes"
        },
        {
            nom: "Victorinox Spartan Transparent Bleu",
            reference: "1.3603.T2",
            prix: "20 000 FCFA",
            image: "photos/1.3603.T2.jpg",
            description: "Le Spartan est l'un des couteaux suisses les plus emblématiques de Victorinox. Compact, léger et polyvalent, il réunit les outils essentiels pour vous accompagner au quotidien, en voyage ou lors de vos activités de plein air.",
            caracteristiques: [
                "Grande lame",
                "Petite lame",
                "Tire-bouchon",
                "Ouvre-boîtes",
                "Petit tournevis",
                "Décapsuleur",
                "Grand tournevis",
                "Dénudeur de fil électrique",
                "Poinçon / alène",
                "Anneau porte-clés"
            ],
            dimensions: "Longueur 91 mm · Poids ~59 g · Fabriqué en Suisse · Côtes transparentes élégantes"
        },
        {
            nom: "Victorinox Spartan Transparent Argent",
            reference: "1.3603.T7",
            prix: "20 000 FCFA",
            image: "photos/1.3603.T7.jpg",
            description: "Le Spartan est l'un des couteaux suisses les plus emblématiques de Victorinox. Compact, léger et polyvalent, il réunit les outils essentiels pour vous accompagner au quotidien, en voyage ou lors de vos activités de plein air.",
            caracteristiques: [
                "Grande lame",
                "Petite lame",
                "Tire-bouchon",
                "Ouvre-boîtes",
                "Petit tournevis",
                "Décapsuleur",
                "Grand tournevis",
                "Dénudeur de fil électrique",
                "Poinçon / alène",
                "Anneau porte-clés"
            ],
            dimensions: "Longueur 91 mm · Poids ~59 g · Fabriqué en Suisse · Côtes transparentes élégantes"
        },
        {
            nom: "Victorinox Huntsman Camouflage",
            reference: "1.3713.94",
            prix: "25 000 FCFA",
            image: "photos/1.3713.94.jpg",
            description: "Les couteaux suisses Victorinox Camouflage sont conçus pour ceux qui recherchent un outil fiable, pratique et durable. Grâce à leur design camouflage unique et leurs multiples fonctions, ils vous accompagnent aussi bien au quotidien que lors de vos activités de plein air.",
            caracteristiques: [
                "Lame en acier inoxydable de haute qualité",
                "Multifonctions pratiques pour un usage quotidien",
                "Design camouflage élégant et original",
                "Fabrication suisse reconnue dans le monde entier",
                "Idéal pour le camping, les voyages, la randonnée et les activités outdoor"
            ]
        },
        {
            nom: "Victorinox Spartan Camouflage",
            reference: "1.3603.94",
            prix: "20 000 FCFA",
            image: "photos/1.3603.94.jpg",
            description: "Les couteaux suisses Victorinox Camouflage sont conçus pour ceux qui recherchent un outil fiable, pratique et durable. Grâce à leur design camouflage unique et leurs multiples fonctions, ils vous accompagnent aussi bien au quotidien que lors de vos activités de plein air.",
            caracteristiques: [
                "Lame en acier inoxydable de haute qualité",
                "Multifonctions pratiques pour un usage quotidien",
                "Design camouflage élégant et original",
                "Fabrication suisse reconnue dans le monde entier",
                "Idéal pour le camping, les voyages, la randonnée et les activités outdoor"
            ]
        },
        {
            nom: "Victorinox Climber Gold, Édition Limitée 2016",
            reference: "1.3703.T88",
            prix: "Prix sur demande",
            image: "photos/1.3703.T88.jpg",
            images: [
                "photos/1.3703.T88.jpg",
                "photos/climber-gold-coffret.jpg",
                "photos/climber-gold-edition.jpg"
            ],
            description: "Le Victorinox Climber Gold Limited Edition 2016 est un couteau suisse collector créé pour célébrer les Jeux Olympiques de Rio 2016. Basé sur le Climber classique 91 mm, il se distingue par ses plaquettes transparentes à effet or 24 carats, qui lui donnent un aspect doré unique et luxueux. Il combine design premium et fonctionnalité complète, fidèle à la gamme Victorinox.",
            caracteristiques: [
                "Édition limitée 2016 (Jeux Olympiques de Rio) 🏅",
                "Plaquettes transparentes avec effet or 24 carats ✨",
                "Base : modèle Climber 91 mm",
                "Environ 14 fonctions intégrées (lames, ciseaux, ouvre-boîtes, tire-bouchon…)",
                "Série limitée (environ 20 000 pièces)",
                "Livré en coffret collector (selon version)",
                "Fabriqué en Suisse 🇨🇭"
            ]
        },
        {
            nom: "Victorinox Evolution S54",
            reference: "2.5393.SE",
            prix: "100 000 FCFA",
            image: "photos/2.5393.SE.jpg",
            description: "Conçu pour les aventuriers et les amateurs d'outils multifonctions, l'Evolution S54 est l'un des modèles les plus complets de Victorinox. Grâce à ses 32 fonctions intégrées, il est prêt à relever tous les défis du quotidien comme des activités en plein air.",
            caracteristiques: [
                "Grande lame verrouillable",
                "Scie à bois",
                "Scie à métal",
                "Pince multifonction",
                "Ciseaux",
                "Boussole rotative",
                "Loupe",
                "Tire-bouchon",
                "Ouvre-boîtes",
                "Décapsuleur",
                "Tournevis Phillips",
                "Lime à ongles",
                "Poinçon / alène",
                "Pincette et cure-dents"
            ],
            dimensions: "Longueur 85 mm · Poids ~221 g · 32 fonctions intégrées · Boussole et loupe incluses · Fabrication suisse"
        },
        {
            nom: "Victorinox EvoWood 14",
            reference: "2.3901.63",
            prix: "30 000 FCFA",
            image: "photos/2.3901.63.jpg",
            description: "L'EvoWood 14 marie l'élégance du bois de noyer à la robustesse légendaire de Victorinox. Compact et raffiné, ce couteau suisse multifonctions est aussi beau que pratique pour un usage quotidien.",
            caracteristiques: [
                "Grande lame",
                "Petite lame",
                "Ciseaux",
                "Tire-bouchon",
                "Ouvre-boîtes et décapsuleur",
                "Tournevis",
                "Poinçon / alène",
                "Anneau porte-clés"
            ],
            dimensions: "Manche en bois de noyer (Walnut) · Fabriqué en Suisse"
        },
        {
            nom: "Victorinox Evolution S557 Wood",
            reference: "2.5221.S63",
            prix: "35 000 FCFA",
            image: "photos/2.5221.S63.jpg",
            description: "L'Evolution S557 Wood est un couteau suisse haut de gamme qui associe l'élégance du bois de noyer à la qualité légendaire de Victorinox. Conçu pour les amateurs d'outils multifonctions, il est aussi beau que pratique.",
            caracteristiques: [
                "19 fonctions intégrées",
                "Grande lame verrouillable",
                "Pince multifonction",
                "Coupe-fil",
                "Ciseaux à micro-denture",
                "Tournevis cruciforme",
                "Ouvre-boîtes et décapsuleur",
                "Tire-bouchon",
                "Lime à ongles",
                "Poinçon / alène",
                "Clé universelle M3, M4 et M5"
            ],
            dimensions: "Longueur 85 mm · Poids 127 g · Manche en bois de noyer (Walnut) · Lame verrouillable · Fabriqué en Suisse"
        },
        {
            nom: "Victorinox Fisherman, Couteau de Pêche",
            reference: "1.4733.72",
            prix: "25 000 FCFA",
            images: ["photos/fisherman.jpg"],
            description: "Lorsque vous entendez parler du couteau suisse, il y a fort à parier que vous pensiez d'abord au légendaire couteau d'officier original. Et la légende se poursuit avec le couteau de poche Fisherman. Conçu pour les pêcheurs, il comprend, bien sûr, un écailleur à poissons et un dégorgeoir. Gardez-le dans votre boîte à accessoires, prêt à venir à bout de vos plus grosses prises.",
            caracteristiques: [
                "Grande lame / Petite lame",
                "Ouvre-boîtes",
                "Tournevis 3 mm et 6 mm",
                "Décapsuleur",
                "Dénudeur de fils électriques",
                "Poinçon alésoir",
                "Ciseaux",
                "Tournevis Phillips 1/2",
                "Crochet multi-usages",
                "Écailleur à poissons",
                "Dégorgeoir",
                "Règle (cm et po)",
                "Anneau, pincettes et cure-dents"
            ],
            dimensions: "Hauteur 20 mm · Longueur 91 mm · Largeur 26 mm · Poids 99 g · 18 fonctions · Fabriqué en Suisse"
        },
        {
            nom: "Victorinox Traveller Lite",
            reference: "1.7905.AVT",
            prix: "70 000 FCFA",
            images: ["photos/traveller-lite.jpg"],
            description: "Le compagnon idéal pour les voyages et les aventures en plein air. Doté de nombreuses fonctions pratiques ainsi que d'outils électroniques intégrés, il vous aide à rester orienté, informé et prêt à toute situation.",
            caracteristiques: [
                "Grande lame et petite lame",
                "Ciseaux de précision",
                "Lampe LED intégrée",
                "Horloge digitale et alarme",
                "Altimètre et baromètre",
                "Thermomètre",
                "Tournevis et ouvre-boîtes",
                "Qualité suisse Victorinox 🇨🇭"
            ]
        },
        {
            nom: "Victorinox Expedition Kit",
            reference: "1.8741.AVT",
            prix: "80 000 FCFA",
            images: ["photos/expedition-kit.jpg"],
            description: "Conçu pour les aventuriers, les voyageurs et les passionnés d'activités en plein air, l'Expedition Kit est l'un des couteaux suisses les plus complets de la gamme Victorinox. Associant outils traditionnels et accessoires d'orientation, il vous accompagne dans toutes vos explorations avec fiabilité et précision.",
            caracteristiques: [
                "41 fonctions pratiques",
                "Boussole et loupe intégrées",
                "Scie à bois et lime à métaux",
                "Horloge, thermomètre et altimètre",
                "Lampe LED",
                "Étui de transport inclus",
                "Qualité suisse reconnue dans le monde entier 🇨🇭"
            ],
            dimensions: "41 fonctions · Boussole, loupe et pierre à aiguiser · Étui en cuir inclus · Fabriqué en Suisse"
        },
        {
            nom: "Victorinox Golf Tool",
            reference: "0.7052.T",
            prix: "20 000 FCFA",
            image: "photos/0.7052.T.jpg",
            description: "Le Victorinox Golf Tool est un outil multifonction spécialement conçu pour les joueurs de golf. Il combine plusieurs fonctions utiles dans un format compact et portable, à emporter facilement sur le parcours. Disponible en rouge ou noir.",
            caracteristiques: [
                "Outil divot, réparation des marques sur le green ⛳",
                "Marqueur de balle magnétique",
                "Brosse de nettoyage pour crampons",
                "Petit couteau / lame utilitaire (selon version)",
                "Anneau porte-clés pour un transport facile",
                "Format compact et portable"
            ]
        },
        {
            nom: "Victorinox Nomad Black",
            reference: "0.8353.3",
            prix: "15 000 FCFA",
            images: [
                "photos/nomad-black.jpg",
                "photos/nomad-black-2.jpg"
            ],
            description: "Grand couteau de poche avec grande lame blocable. Les fonctions du couteau de poche Picknicker offrent un excellent compromis aux gens de la ville comme à ceux de la campagne. Sa légèreté vous permet de l'emporter partout avec vous. Tandis que grâce à sa robustesse, vous pouvez compter sur lui en toutes circonstances. Sa lame blocable est aussi résistante que tranchante. Peu importe où vos aventures vous mènent, gardez toujours votre Picknicker à portée de main.",
            caracteristiques: [
                "Grande lame blocable",
                "Tire-bouchon",
                "Ouvre-boîtes et tournevis",
                "Décapsuleur",
                "Manche noir Onyx"
            ]
        },
        {
            nom: "Victorinox Trailmaster Black",
            reference: "0.8463.3",
            prix: "17 000 FCFA",
            images: [
                "photos/trailmaster-black.jpg",
                "photos/trailmaster-black-2.jpg"
            ],
            description: "Grand couteau de poche avec 12 fonctions. Une petite balade matinale peut vite se transformer en véritable aventure. Mais ce ne sera bientôt plus un problème avec le couteau de poche Trailmaster. Entre ses côtes robustes, vous trouverez 12 fonctions et toute l'aide dont vous aurez besoin pour relever les défis du quotidien. Une chose est sûre, vous pourrez compter sur lui.",
            caracteristiques: [
                "12 fonctions",
                "Grande et petite lames",
                "Scie à bois",
                "Tire-bouchon",
                "Manche noir Onyx"
            ]
        },
        {
            nom: "Victorinox Classic SD Camouflage",
            reference: "0.6223.94",
            prix: "15 000 FCFA",
            image: "photos/classic-sd-camouflage.jpg",
            description: "Petit couteau de poche avec ciseaux et tournevis. Tout a commencé avec le couteau d'officier suisse qui, un siècle plus tard, reste une icône en matière de fonctionnalité et d'élégance. Comme tous nos couteaux, le Classic est conçu pour durer toute une vie. Il offre à chacun toutes les fonctions indispensables pour ses aventures du quotidien dans un design à la fois élégant et intemporel.",
            caracteristiques: [
                "Petite lame",
                "Ciseaux",
                "Lime à ongles / tournevis",
                "Cure-dents et pincette",
                "Coloris camouflage"
            ]
        },
        {
            nom: "Victorinox Ranger Boatsman MW Grip",
            reference: "0.9798.MWC8",
            prix: "100 000 FCFA",
            images: [
                "photos/ranger-boatsman-mw-grip.jpg",
                "photos/ranger-boatsman-mw-grip-2.jpg",
                "photos/ranger-boatsman-mw-grip-3.jpg"
            ],
            video: "photos/ranger-boatsman-mw-grip-demo.mp4",
            description: "Grand couteau de poche avec démanilleur. En tant qu'explorateur de la vie, vous savez bien que c'est le voyage qui compte, pas la destination. Immédiatement reconnaissable avec ses côtes jaunes et noires, le Ranger Boatsman MW Grip est le compagnon idéal de vos aventures en mer. Hissez la grand-voile et affrontez les vagues du quotidien, sachant que la réussite n'est pas loin. Ses côtes ergonomiques antidérapantes vous permettent aussi de garder le contrôle en toutes circonstances.",
            caracteristiques: [
                "Démanilleur intégré",
                "Grande lame et scie",
                "Tire-bouchon",
                "Réglette graduée",
                "Côtes MW Grip jaune et noir, antidérapantes"
            ]
        },
        {
            nom: "Victorinox Ranger Wood 55",
            reference: "0.9561.63",
            prix: "65 000 FCFA",
            images: [
                "photos/ranger-wood-55.jpg",
                "photos/ranger-wood-55-detail-1.jpg",
                "photos/ranger-wood-55-detail-2.jpg"
            ],
            description: "Grand couteau de poche avec d'élégantes côtes en bois. Le Ranger 55 Wood dispose de nombreuses fonctions toutes plus utiles les unes que les autres. Il comprend notamment une scie à bois et une grande lame blocable. Mais il se distingue surtout par ses élégantes côtes en bois de noyer. C'est d'ailleurs probablement la première chose que vous remarquerez, avant d'être bluffé par ses nombreuses fonctions.",
            caracteristiques: [
                "Grande lame blocable",
                "Scie à bois",
                "Tire-bouchon",
                "Décapsuleur",
                "Côtes en bois de noyer véritable",
                "Red Dot Design Award 2015"
            ]
        },
        {
            nom: "Victorinox Nail Clip 580 Red",
            reference: "0.6463",
            prix: "18 000 FCFA",
            image: "photos/nail-clip-580-red.jpg",
            description: "Petit couteau de poche avec coupe-ongles. Profitez d'un outil multifonctions aussi affûté que votre style. Comme chaque couteau de poche Victorinox, le Nail Clip 580 compact vous suivra partout, dans la nature comme au bureau. Grâce à son mécanisme de fermeture, il assurera autant la protection de vos doigts que la propreté de vos ongles.",
            caracteristiques: [
                "Coupe-ongles à mécanisme de fermeture",
                "Lame de poche",
                "Lime à ongles et nettoie-ongles",
                "Ciseaux",
                "Format compact de poche",
                "Red Dot Design Award 2016"
            ]
        },
        {
            nom: "Victorinox Picknicker Red",
            reference: "0.8353",
            prix: "15 000 FCFA",
            image: "photos/picknicker-red.jpg",
            description: "Grand couteau de poche avec grande lame blocable. Les fonctions du couteau de poche Picknicker offrent un excellent compromis aux gens de la ville comme à ceux de la campagne. Sa légèreté vous permet de l'emporter partout avec vous. Tandis que grâce à sa robustesse, vous pouvez compter sur lui en toutes circonstances. Sa lame blocable est aussi résistante que tranchante. Peu importe où vos aventures vous mènent, gardez toujours votre Picknicker à portée de main.",
            caracteristiques: [
                "Grande lame blocable",
                "Tire-bouchon",
                "Ouvre-boîtes et tournevis",
                "Décapsuleur",
                "Manche rouge"
            ]
        },
        {
            nom: "Victorinox Spartan Ecoline Red",
            reference: "3.3603",
            prix: "14 000 FCFA",
            image: "photos/spartan-ecoline-red.jpg",
            description: "Le couteau suisse Spartan Ecoline correspond au célèbre Victorinox Spartan, en version économique. Il est en tout point similaire, excepté la finition du manche : nylon rouge mat, là où le Spartan classique est rouge brillant. Il est proposé avec les 12 fonctions de base.",
            caracteristiques: [
                "12 fonctions de base",
                "Grande et petite lames",
                "Tire-bouchon",
                "Ouvre-boîtes et tournevis",
                "Décapsuleur et dénudeur de fils",
                "Manche nylon rouge mat"
            ]
        },
        {
            nom: "Victorinox Waiter Red",
            reference: "2.3303",
            prix: "12 000 FCFA",
            image: "photos/waiter-red.jpg",
            description: "Couteau de poche de taille moyenne avec tire-bouchon. Nous portons un toast : à notre couteau d'officier original que nous avons spécialement revisité pour les amateurs de vin. Avec son tire-bouchon intégré, le couteau de poche Waiter est toujours prêt pour une dégustation. Rouge, blanc ou encore pétillant, le vin est toujours meilleur lorsque vous avez tous les accessoires pour le savourer.",
            caracteristiques: [
                "Tire-bouchon",
                "Grande lame",
                "Décapsuleur et tournevis",
                "Dénudeur de fils électriques",
                "Anneau porte-clés",
                "Format moyen de poche"
            ]
        }
    ],
    swiss_cards: [
        {
            "nom": "Victorinox SwissCard Nailcare Bleu glacier (Turquoise)",
            "reference": "0.7240.T21",
            "prix": "Prix sur demande",
            "image": "photos/swisscard-nailcare-turquoise.jpg",
            "images": [
                        "photos/swisscard-nailcare-turquoise.jpg",
                        "photos/swisscard-nailcare-turquoise-outils.jpg"
            ],
            "description": "Une trousse de soin et de dépannage au format carte, à glisser dans un portefeuille. Sa finition bleu glacier translucide révèle 13 fonctions pratiques, dont une lime à ongles en verre et des ciseaux. Un cadeau compact pour les collaborateurs, les clients et les partenaires.",
            "caracteristiques": [
                        "13 fonctions intégrées",
                        "Lime à ongles en verre et ciseaux",
                        "Loupe, pincettes et cure-dents",
                        "Stylo bille pressurisé, épingle et tournevis",
                        "Règles graduées en cm et en pouces",
                        "Coloris bleu glacier translucide (turquoise)",
                        "Fabriquée en Suisse"
            ]
},
        {
            nom: "Victorinox SwissCard Classic Sapphire (Bleu)",
            reference: "0.7122.T2",
            prix: "15 000 FCFA",
            image: "photos/0.7122.T2.jpg",
            description: "Toute l'ingéniosité du couteau suisse dans un format carte pratique et élégant. Glissez-la dans votre portefeuille et gardez à portée de main plusieurs outils essentiels pour le quotidien : ciseaux, lime à ongles, tournevis, stylo, pince à épiler et bien plus encore.",
            caracteristiques: [
                "Compacte et légère",
                "Design intelligent",
                "Qualité suisse reconnue dans le monde entier",
                "Idéale pour le bureau, les voyages et les usages quotidiens"
            ]
        },
        {
            nom: "Victorinox SwissCard Classic Ruby (Rouge)",
            reference: "0.7100.T",
            prix: "15 000 FCFA",
            image: "photos/0.7100.T.jpg",
            description: "Toute l'ingéniosité du couteau suisse dans un format carte pratique et élégant. Glissez-la dans votre portefeuille et gardez à portée de main plusieurs outils essentiels pour le quotidien : ciseaux, lime à ongles, tournevis, stylo, pince à épiler et bien plus encore.",
            caracteristiques: [
                "Compacte et légère",
                "Design intelligent",
                "Qualité suisse reconnue dans le monde entier",
                "Idéale pour le bureau, les voyages et les usages quotidiens"
            ]
        },
        {
            nom: "Victorinox SwissCard Classic Onyx (Noir)",
            reference: "0.7133.T3",
            prix: "15 000 FCFA",
            image: "photos/0.7133.T3.jpg",
            description: "Toute l'ingéniosité du couteau suisse dans un format carte pratique et élégant. Glissez-la dans votre portefeuille et gardez à portée de main plusieurs outils essentiels pour le quotidien : ciseaux, lime à ongles, tournevis, stylo, pince à épiler et bien plus encore.",
            caracteristiques: [
                "Compacte et légère",
                "Design intelligent",
                "Qualité suisse reconnue dans le monde entier",
                "Idéale pour le bureau, les voyages et les usages quotidiens"
            ]
        },
        {
            nom: "Victorinox SwissCard Lite (Rouge / Noir / Bleu)",
            reference: "0.7300.T",
            prix: "15 000 FCFA",
            image: "photos/swisscard-lite.jpg",
            description: "Toute l'ingéniosité du couteau suisse dans un format carte pratique et élégant, avec une lampe LED intégrée. Glissez-la dans votre portefeuille et gardez à portée de main vos outils essentiels, de jour comme de nuit. Disponible en Rouge, Noir et Bleu.",
            caracteristiques: [
                "Lampe LED intégrée",
                "Compacte et légère",
                "Design intelligent",
                "Qualité suisse reconnue dans le monde entier",
                "Idéale pour le bureau, les voyages et les usages quotidiens"
            ]
        }
    ],
    viande: [
        { nom: "Couteau à Désosser Fibrox Rouge", reference: "5.6001.15", prix: "15 000 FCFA", image: "photos/5615.JPEG", description: "Couteau à désosser à lame étroite de 15 cm et manche Fibrox antidérapant, pour un désossage net et précis de la viande." },
        { nom: "Couteau à Désosser Fibrox Bleu", reference: "5.6002.15", prix: "15 000 FCFA", image: "photos/56215.JPEG", description: "Couteau à désosser à lame de 15 cm et manche Fibrox bleu (codage couleur HACCP), pour une découpe professionnelle et hygiénique." },
        { nom: "Couteau à Désosser Fibrox Noir", reference: "5.6003.15", prix: "15 000 FCFA", image: "photos/56315.JPEG", description: "Couteau à désosser à lame de 15 cm et manche Fibrox noir antidérapant, robuste et précis pour les professionnels de la viande." },
        { nom: "Couteau à Saigner Fibrox Rouge", reference: "5.5501.18", prix: "18 000 FCFA", image: "photos/5518.JPEG", description: "Couteau à saigner à lame pointue et rigide de 18 cm, conçu pour l'abattage et la saignée dans le respect des règles d'hygiène." },
        { nom: "Couteau à Saigner Fibrox Bleu", reference: "5.5502.18", prix: "18 000 FCFA", image: "photos/55218.JPEG", description: "Couteau à saigner à lame de 18 cm et manche Fibrox bleu, robuste et précis pour un usage professionnel intensif." },
        { nom: "Couteau Boucher Fibrox Noir (18 cm)", reference: "5.7403.18", prix: "20 000 FCFA", image: "photos/5718.JPEG", description: "Couteau de boucher professionnel à lame large de 18 cm, idéal pour parer, dépecer et trancher avec puissance." },
        { nom: "Couteau Boucher Fibrox Noir (20 cm)", reference: "5.7403.20", prix: "22 000 FCFA", image: "photos/5720.JPEG", description: "Couteau de boucher professionnel à lame de 20 cm, parfait équilibre entre précision et puissance pour la découpe des grosses pièces." },
        { nom: "Couteau Boucher Fibrox Noir (25 cm)", reference: "5.7403.25", prix: "25 000 FCFA", image: "photos/5725.JPEG", description: "Couteau de boucher à grande lame de 25 cm, conçu pour dépecer et trancher les pièces les plus volumineuses." },
        {
            nom: "Couperet de Cuisine",
            reference: "5.4003.18",
            prix: "33 000 FCFA",
            image: "photos/5418.JPEG",
            images: [
                "photos/5418.JPEG",
                "photos/5.4003.18-lame.jpg",
                "photos/5.4063.18-chinois.jpg",
                "photos/couperets-catalogue.jpg"
            ],
            description: "Couperet puissant à lame large de 18 cm pour hacher et trancher la viande avec efficacité. Disponible en version 320 g (5.4003.18) et 600 g (5.4003.19), ainsi qu'en version chinoise (5.4063.18) pour hacher, trancher et émincer avec précision."
        },
        { nom: "Couteau à Découper Fibrox", reference: "5.2003.22", prix: "22 000 FCFA", image: "photos/5222.JPEG", description: "Couteau à découper à lame de 22 cm et manche Fibrox antidérapant, conçu pour trancher viandes et rôtis avec aisance." },
        {
            nom: "Victorinox Couteau à fileter Fibrox, lame flexible 18 cm",
            reference: "5.3813.18BK",
            prix: "15 000 FCFA",
            image: "photos/couteau-filet-flexible.jpg",
            images: [
                "photos/couteau-filet-flexible.jpg",
                "photos/couteau-filet-flexible-emballage.jpg"
            ],
            description: "Couteau à dénerver et à fileter Victorinox à lame super flexible de 18 cm et manche Fibrox noir. Sa lame à pointe centrée offre un contrôle précis pour fileter et dépouiller le poisson, tandis que le manche antidérapant assure une prise en main sûre.",
            caracteristiques: [
                "Lame super flexible de 18 cm",
                "Manche noir Fibrox antidérapant",
                "Pointe centrée pour les préparations délicates",
                "Fabrication suisse",
                "Compatible lave-vaisselle"
            ]
        }
    ],
    couteaux_cuisine: [
        {
            "nom": "Coffret Swiss Classic de couteaux d’office, 6 pièces",
            "reference": "5.1111.6",
            "prix": "13 000 FCFA",
            "image": "photos/5.1111.6-coffret.jpg",
            "images": [
                "photos/5.1111.6-coffret.jpg",
                "photos/5.1111.6-detail.jpg"
            ],
            "description": "Le couteau d’office est l’outil indispensable de toute cuisine. Prêt à relever les défis culinaires les plus minutieux, ce petit couteau utilitaire s’acquitte avec précision et agilité d’une multitude de tâches : épépiner un piment jalapeño, déveiner des crevettes, peler un kumquat ou hacher de l’ail. Avec ce coffret Swiss Classic de 6 pièces, trouvez l’outil idéal pour chaque préparation.",
            "caracteristiques": [
                "Coffret de 6 pièces",
                "Couteaux d’office à lames ondulées et à lames droites",
                "Manches rouges",
                "Idéal pour les préparations culinaires de précision"
            ]
        },
        {
            nom: "Swiss Classic, Couteau d'Office au Tranchant Denté",
            reference: "6.7832",
            prix: "1 000 FCFA",
            image: "photos/6.7832.jpg",
            images: [
                "photos/6.7832.jpg",
                "photos/6.7832-coloris.jpg",
                "photos/6.7832-jaune.jpg",
                "photos/6.7832-bleu.jpg"
            ],
            description: "Ce couteau à tomates et de table présente une lame en acier inoxydable professionnelle au tranchant denté. Ces ustensiles sont parfaits pour mener à bien un vaste éventail de préparations culinaires et couper impeccablement les aliments. Son manche ergonomique et léger garantit une excellente maîtrise et un confort optimal. Fabriqué en Suisse et résistant au lave-vaisselle, il apporte fiabilité et efficacité en cuisine, au quotidien.",
            caracteristiques: [
                "Lame en acier inoxydable professionnelle au tranchant denté",
                "Couteau à tomates et de table, pour un vaste éventail de préparations culinaires",
                "Coupe impeccable des aliments",
                "Manche ergonomique et léger pour une excellente maîtrise et un confort optimal",
                "Résistant au lave-vaisselle",
                "Disponible en plusieurs coloris",
                "Fabriqué en Suisse 🇨🇭"
            ]
        },
        {
            "nom": "Lot de 7 couteaux de table dentés Swiss Classic",
            "prix": "5 000 FCFA",
            "image": "photos/swiss-classic-lot-couteaux-dentes.jpg",
            "description": "Lot de sept couteaux de table Victorinox Swiss Classic à lame dentée. La photo illustre les coloris."
        },
        {
            "nom": "Couteau d’office Swiss Classic vert, 10 cm",
            "reference": "6.7704.C1",
            "prix": "4 000 FCFA",
            "image": "photos/victorinox-6-7704-c1-vert.jpg",
            "description": "Couteau d'office polyvalent à lame lisse de 10 cm, idéal pour éplucher, parer et trancher au quotidien."
        },
        {"nom": "Couteau d’office Swiss Classic bleu, 8 cm", "reference": "6.7602.C1", "prix": "3 300 FCFA", "image": "photos/victorinox-6-7602-c1.jpg", "description": "Lame lisse à bout pointu pour préparer et éplucher fruits et légumes."},
        {"nom": "Couteau d’office Swiss Classic noir, 8 cm", "reference": "6.7603", "prix": "3 300 FCFA", "image": "photos/victorinox-6-7603.jpg", "description": "Lame lisse à bout pointu et manche noir pour les préparations de précision."},
        {
            nom: "Couteau d’office Fibrox, 10 cm",
            reference: "5.5103.10BK",
            prix: "11 000 F CFA",
            images: [
                "photos/fibrox-office-5510310bk.jpg",
                "photos/5510.JPEG"
            ],
            description: "Sa lame courte et affûtée permet d’éplucher, de parer et de tailler les fruits et légumes avec précision. Son manche antidérapant offre une bonne prise en main.",
            caracteristiques: [
                "Lame lisse de 10 cm",
                "Manche noir antidérapant",
                "Fabriqué en Suisse",
                "Compatible lave-vaisselle"
            ]
        },
        {
            nom: "Couteau à fileter Fibrox, 20 cm",
            reference: "5.3763.20",
            prix: "13 700 F CFA",
            image: "photos/fibrox-fileter-5376320.jpg",
            description: "Sa lame longue, étroite et flexible épouse les contours du poisson pour lever des filets nets. Son manche antidérapant facilite les gestes précis.",
            caracteristiques: [
                "Lame flexible de 20 cm",
                "Manche noir antidérapant",
                "Fabriqué en Suisse",
                "Compatible lave-vaisselle"
            ]
        },
        { nom: "Couteau à Décorer", reference: "7.6054.3", prix: "Prix sur demande", image: "photos/7.6054.3.jpg", description: "Couteau à décorer à denture plate de 4 mm, lame de 8,5 cm. Idéal pour la présentation des fruits et légumes." },
        { nom: "Couteau à Décorer Forgé", reference: "7.6052 / 7.6053.3", prix: "Prix sur demande", image: "photos/7.6053.3.jpg", description: "Couteau à décorer forgé à denture profonde de 5 mm, lame de 11 cm. Manche bois lamellé (7.6052) ou synthétique sans rivets (7.6053.3)." },
        { nom: "Couteau à Huîtres, Manche Bois", reference: "7.6391 / 7.6392", prix: "Prix sur demande", image: "photos/7.6391.jpg", description: "Couteau à huîtres avec garde de protection. Manche en bois lamellé (7.6391) ou synthétique noir (7.6392)." },
        { nom: "Couteau à Huîtres avec Garde", reference: "7.6393", prix: "Prix sur demande", image: "photos/7.6393.jpg", description: "Couteau à huîtres à lame inox robuste, garde de protection et manche synthétique antidérapant." },
        {
            nom: "Couteau à pain Victorinox, tranchant denté",
            reference: "7.7123",
            prix: "Prix sur demande",
            images: [
                "photos/couteau-pain-7.7123-02.jpg"
            ],
            description: "Grâce à une lame forgée, le couteau à pain, cet ustensile utilisé au quotidien, se mue en un outil d’une incroyable fiabilité. Rien n’y résiste en cuisine : aucune croûte n’est trop épaisse, aucune peau n’est trop dure ! Son tranchant denté et son équilibre parfait garantissent une précision remarquable à chaque utilisation. De plus, sa qualité supérieure lui confère une longévité exceptionnelle.",
            caracteristiques: [
                "Lame forgée",
                "Tranchant denté pour les pains et les croûtes épaisses",
                "Équilibre précis et coupe régulière",
                "Conçu pour un usage quotidien en cuisine"
            ]
        },
        {
            nom: "Victorinox Grand Maître Steak Knife Serrated, 12 cm — Noir",
            reference: "7.7203.12",
            prix: "Prix sur demande",
            image: "photos/couteau-steak-7.7203.12.jpg",
            description: "Le couteau à steak Victorinox Grand Maître de 12 cm est un outil de cuisine performant. Conçu pour couper facilement les viandes, ce modèle affiche une élégance typique de la marque. Sa lame dentée en acier inoxydable offre une coupe précise, tandis que son manche en polyoxyméthylène garantit confort et durabilité lors de son utilisation quotidienne. Léger et élégant, ce couteau est aussi résistant à des températures allant jusqu’à 130 °C et se lave facilement en machine, ce qui en fait un choix judicieux pour toute cuisine.",
            caracteristiques: [
                "Lame dentée en acier inoxydable",
                "Lame de 12 cm",
                "Manche noir en polyoxyméthylène",
                "Équilibre, confort et précision",
                "Lavable au lave-vaisselle"
            ],
            dimensions: "Longueur de lame 12 cm · Manche noir · Fabriqué pour un usage quotidien"
        }
    ],
    cuisine: [
        {
            "nom": "Victorinox Swiss Classic, Coffret de Cuisine 5 Pièces",
            "reference": "6.7133.5G",
            "prix": "Prix sur demande",
            "image": "photos/swiss-classic-5-pieces-6.7133.5G.jpg",
            "description": "Un coffret de cinq couteaux complémentaires pour les préparations du quotidien : éplucher, trancher, émincer et couper le pain. Les lames en acier inoxydable et les manches ergonomiques associent précision, confort et facilité d’entretien.",
            "caracteristiques": [
                        "5 couteaux complémentaires",
                        "Lames en acier inoxydable, tranchants lisses et dentés",
                        "Manches noirs ergonomiques",
                        "Fabriqué en Suisse",
                        "Compatible lave-vaisselle"
            ]
},
        {
            "nom": "Victorinox Swiss Modern, Ensemble de Table 12 Pièces Bleu",
            "reference": "6.9096.12W2.12",
            "prix": "Prix sur demande",
            "image": "photos/swiss-modern-table-12-bleu.jpg",
            "description": "Un ensemble de table pour six convives, composé de 6 couteaux à steak à lame dentée de 12 cm et de 6 fourchettes assorties. Les manches bleus aux lignes contemporaines apportent une touche élégante aux repas et aux réceptions.",
            "caracteristiques": [
                        "12 pièces : 6 couteaux et 6 fourchettes",
                        "Lames dentées de 12 cm en acier inoxydable",
                        "Manches synthétiques ergonomiques bleus",
                        "Compatible lave-vaisselle",
                        "Pour les réceptions et les cadeaux d’entreprise"
            ]
},
        {
            nom: "Ménagère Swiss Modern noire, 12 pièces",
            reference: "6.9093.11W.12",
            prix: "Prix à la demande",
            image: "photos/swiss-modern-noir-12-pieces.jpg",
            description: "Ce coffret pour six convives réunit six fourchettes et six couteaux de table à lame dentelée. Les couverts sont en acier inoxydable et dotés de manches synthétiques noirs.",
            caracteristiques: [
                "6 couteaux de table et 6 fourchettes",
                "Lames dentelées de 11 cm",
                "Manches synthétiques noirs",
                "Compatible lave-vaisselle"
            ]
        },
        {
            "nom": "Victorinox Swiss Modern, Ensemble de Table 24 Pièces Noir",
            "reference": "6.9093.12W.24",
            "prix": "Prix sur demande",
            "image": "photos/swiss-modern-table-24-noir.jpg",
            "description": "Un service de table complet pour six convives, réunissant 6 couteaux à steak à lame dentée de 12 cm, 6 fourchettes, 6 cuillères à soupe et 6 cuillères à café. Des manches noirs sobres et une présentation en coffret pour recevoir ou offrir.",
            "caracteristiques": [
                        "24 pièces pour 6 convives",
                        "6 couteaux, 6 fourchettes, 6 cuillères à soupe et 6 cuillères à café",
                        "Lames dentées de 12 cm en acier inoxydable",
                        "Manches synthétiques noirs",
                        "Compatible lave-vaisselle"
            ]
},
        {
            nom: "Bloc Porte-Couteaux Swiss Classic, 11 Pièces",
            reference: "6.7153.11",
            prix: "150 000 FCFA",
            image: "photos/6.7153.11.jpg",
            images: [
                "photos/6.7153.11.jpg",
                "photos/6.7153.11-cuisine.jpg",
                "photos/6.7153.11-couteaux.jpg"
            ],
            description: "Bloc porte-couteaux multifonction au design naturel. Le bloc porte-couteaux comprend des ustensiles de qualité professionnelle et déborde d'inspiration. Chacune de ses 11 pièces est conçue pour vous aider à arriver à vos fins plus efficacement et plus agréablement que vous ne l'auriez imaginé. Il comporte tout ce dont vous avez besoin pour repousser les limites de votre créativité culinaire… Imaginez les possibilités qui s'offrent à vous !",
            caracteristiques: [
                "Éplucheur, deux tranchants",
                "Couteau à steak Swiss Classic, tranchant denté, 11 cm",
                "Couteau d'office Swiss Classic, tranchant denté, 8 cm",
                "Couteau d'office Swiss Classic, pointe milieu, 8 cm",
                "Couteau d'office Swiss Classic, pointe milieu, 10 cm",
                "Couteau à tomates et de table Swiss Classic, tranchant denté, 11 cm",
                "Couteau à découper Swiss Classic, 15 cm",
                "Couteau à découper Swiss Classic, 22 cm",
                "Couteau Santoku Swiss Classic, lame alvéolée, 17 cm",
                "Couteau à pain Swiss Classic, tranchant denté, 21 cm",
                "Fusil de ménage, rond, 20 cm"
            ],
            dimensions: "Hauteur 35,5 cm · Bloc en bois de hêtre · Fabriqué en Suisse 🇨🇭"
        },
        {
            nom: "Mallette de Chef Victorinox, 14 Pièces",
            reference: "5.4903",
            prix: "250 000 FCFA",
            image: "photos/5.4903.jpg",
            description: "👨‍🍳 Pensée pour les passionnés de cuisine comme pour les professionnels, cette mallette de chef Victorinox réunit les essentiels pour travailler avec précision, confort et efficacité. La qualité suisse au service de votre créativité en cuisine. 🇨🇭🔪",
            caracteristiques: [
                "Une sélection de couteaux indispensables pour toutes les préparations",
                "Un fusil à aiguiser pour maintenir un tranchant optimal",
                "Des ustensiles de cuisine soigneusement sélectionnés",
                "Une mallette robuste et pratique pour transporter et protéger votre matériel",
                "Lames en acier inoxydable de haute qualité",
                "Tranchant durable et précision exceptionnelle",
                "Poignées ergonomiques pour une prise en main confortable",
                "Idéale pour les chefs, étudiants en cuisine et passionnés de gastronomie"
            ],
            dimensions: "Mallette 46 × 32 cm · 14 pièces · Fabriqué en Suisse 🇨🇭"
        },
        {
            nom: "Ménagère Victorinox Swiss Classic 12 Pièces",
            reference: "6.7833.12",
            prix: "50 000 FCFA",
            image: "photos/6.7833.12.jpg",
            description: "Le set Victorinox Swiss Classic 12 pièces est une ménagère élégante et pratique conçue pour un usage quotidien, idéale pour les repas en famille ou les occasions spéciales. Ce coffret comprend 6 couteaux de table à lame dentelée de 11 cm et 6 fourchettes assorties. Les lames tranchantes et dentelées, inspirées des couteaux de cuisine Victorinox, coupent sans effort viandes, légumes et aliments du quotidien, tandis que les manches ergonomiques en polypropylène offrent une prise en main confortable et sécurisée.",
            caracteristiques: [
                "6 couteaux de table à lame dentelée 11 cm + 6 fourchettes assorties",
                "Design simple et moderne",
                "Très résistant et durable",
                "Légers et faciles à utiliser",
                "Compatibles lave-vaisselle",
                "Idéal pour un usage quotidien ou professionnel"
            ]
        },
        {
            nom: "Victorinox Swiss Classic, Set de Cuisine 5 Pièces",
            reference: "6.7133.5",
            prix: "45 000 FCFA",
            image: "photos/6.7133.5.webp",
            description: "Le set de cuisine Victorinox Swiss Classic 5 pièces est un coffret de couteaux polyvalents conçu pour répondre à tous les besoins essentiels en cuisine. Il comprend un couteau d'office (petits travaux, épluchage), un couteau universel, un couteau à légumes / éminceur, un couteau de chef (ou Santoku selon la version) et un couteau à pain. Les lames en acier inoxydable Victorinox sont reconnues pour leur durabilité, leur tranchant précis et leur facilité d'aiguisage, tandis que les manches ergonomiques assurent une excellente prise en main, confortable et sécurisée.",
            caracteristiques: [
                "Polyvalent pour toutes les préparations",
                "Qualité professionnelle Victorinox",
                "Lames tranchantes et résistantes",
                "Bonne prise en main ergonomique",
                "Idéal pour une cuisine maison ou professionnelle"
            ]
        },
        {
            nom: "Tire-Bouchon avec Coupe-Capsule Intégré",
            reference: "7.6903",
            prix: "8 000 FCFA",
            image: "photos/7.6903.jpg",
            images: [
                "photos/7.6903.jpg",
                "photos/tire-bouchon-capsule.jpg",
                "photos/tire-bouchon-boite.jpg"
            ],
            description: "Plus besoin de combines laborieuses, voire dangereuses, pour ouvrir vos bouteilles, vous allez désormais pouvoir les déboucher en un clin d'œil. Après avoir retiré l'aluminium qui entoure le goulot de la bouteille, il vous suffit d'insérer la spirale de notre tire-bouchon dans le bouchon et de tourner doucement afin que le bouchon sorte progressivement de la bouteille. Plus besoin de forcer ni de lutter contre des bouchons récalcitrants : laissez la magie opérer, sans effort et tout en délicatesse.",
            caracteristiques: [
                "Coupe-capsule intégré pour retirer l'aluminium du goulot",
                "Spirale qui extrait le bouchon en douceur, progressivement",
                "Ouverture sans effort et sans forcer",
                "Vient à bout des bouchons les plus récalcitrants",
                "Prise en main confortable et sûre",
                "Qualité Victorinox 🇨🇭"
            ],
            dimensions: "Spirale sans fin · Coupe-capsule intégré · Ouverture sans effort"
        },
        {
            "nom": "Ciseaux multi-usages équipés de branches ergonomiques et de lames très aiguisées en acier inoxydable",
            "reference": "7.6376",
            "prix": "7 000 FCFA",
            "images": [
                "photos/7.6376-multi-usages-1.jpg",
                "photos/7.6376-multi-usages-2.jpg"
            ],
            "description": "Surpassez-vous en cuisine grâce à nos ciseaux multi-usages avec lesquels vous pourrez accomplir de nombreuses tâches, telles que hacher des fines herbes et des épices, couper de la pâte, retirer des racines et bien plus encore. Pourvus de branches ergonomiques et de lames ajustables très aiguisées en acier inoxydable, ces ciseaux se désassemblent en un clin d’œil et se nettoient avec la plus grande facilité. Un outil intégré permet d’ouvrir les bouteilles à bouchon à vis et de casser les noix proprement. Chaque article est assorti d’une garantie à vie."
        },
        {
            "nom": "Ciseaux à lames en acier inoxydable et poignées synthétiques",
            "reference": "8.0908.21",
            "prix": "Prix sur demande",
            "images": [
                "photos/8.0908.21-ciseaux-maison-1.jpg",
                "photos/8.0908.21-ciseaux-maison-2.jpg"
            ],
            "description": "Outil indispensable dans toute maison, une paire de ciseaux se doit d'être fiable, précise, pratique et durable. C'est pourquoi nous avons intégré toutes ces qualités à nos ciseaux pour la maison et les professionnels, les rendant aussi performants au travail qu'à la maison. Dotés de lames en acier inoxydable d'une dureté exceptionnelle et de poignées en matière synthétique, ces ciseaux simples, pratiques et ergonomiques sont de véritables outils polyvalents."
        },
        {
            "nom": "Ciseaux de tailleur, 12 cm",
            "reference": "8.1119.26",
            "prix": "Prix sur demande",
            "images": [
                "photos/8.1119.26-ciseaux-tailleur-lifestyle.jpg",
                "photos/8.1119.26-ciseaux-tailleur.jpg"
            ],
            "description": "Ciseaux de tailleur à poignée noire polie. Affirmez votre style avec nos ciseaux de tailleur professionnels. Leur manche laqué noir poli est doté d'un long chas. Les lames en acier au carbone, soigneusement fabriquées, sont idéales pour couper même les tissus épais, et leur tension est facilement réglable grâce à une vis. L'outil parfait pour tout artisan. Garantie à vie."
        },
        {
            "nom": "Ciseaux Victorinox à bout pointu, 13 cm",
            "reference": "0.0903.13",
            "prix": "7 000 FCFA",
            "image": "photos/0.0903.13-ciseaux-bout-pointu.jpg",
            "description": "Ciseaux Victorinox d'une fonctionnalité exceptionnelle. Lames tranchantes en acier inoxydable et poignées ergonomiques en plastique noir. Pour droitiers.",
            "dimensions": "Longueur totale : 13 cm"
        },
        {
            "nom": "Ciseaux Victorinox à bout rond, 13 cm",
            "reference": "8.0962.13",
            "prix": "7 000 FCFA",
            "image": "photos/8.0962.13-ciseaux-bout-rond.jpg",
            "description": "Ciseaux Victorinox de 13 cm à bout rond."
        },
        {
            "nom": "Petits ciseaux pour la maison « Italy », 4 cm",
            "reference": "8.1017.10",
            "prix": "Prix sur demande",
            "images": [
                "photos/8.1017.10-ciseaux-italy-1.jpg",
                "photos/8.1017.10-ciseaux-italy-2.jpg"
            ],
            "description": "Petits ciseaux pour la maison avec des branches synthétiques confortables. Découvrez le plus petit modèle de notre collection « Italy ». Confortables, grâce à leurs branches synthétiques ergonomiques, les ciseaux pour la maison « Italy » sont également équipés de lames très aiguisées en acier inoxydable, l’alliance parfaite pour accomplir une multitude de travaux généraux de découpe. Leurs lames s’ajustent et se désassemblent facilement, et leur design tout en légèreté garantit une manipulation sans effort. Investissez dans un outil conçu pour durer. Chaque article est assorti d’une garantie à vie."
        },
        { nom: "Cisaille à Volaille «Victorinox»", reference: "7.6343", prix: "Prix sur demande", image: "photos/7.6343.jpg", description: "Cisaille à volaille en inox, longueur totale 25 cm. Ressort spiralé remplaçable (7.6343.11)." },
        { nom: "Cisaille à Volaille «Professional»", reference: "7.6344", prix: "Prix sur demande", image: "photos/7.6344.jpg", description: "Cisaille à volaille professionnelle en inox, longueur totale 25 cm." },
        { nom: "Cisaille à Volaille à Ressort Tampon", reference: "7.6345", prix: "Prix sur demande", image: "photos/7.6345.jpg", description: "Cisaille à volaille tout inox avec ressort tampon, longueur totale 25 cm." },
        { nom: "Batte à Viande Inox", reference: "7.7305", prix: "Prix sur demande", image: "photos/7.7305.jpg", description: "Batte à viande professionnelle entièrement en inox, 1250 g. Pour attendrir et aplatir les viandes." },
        { nom: "Éplucheur à Pommes de Terre", reference: "5.0103 / 5.0101", prix: "Prix sur demande", image: "photos/5.0103.jpg", description: "Éplucheur à un tranchant pour droitier. Manche synthétique noir (5.0103) ou rouge (5.0101)." },
        { nom: "Éplucheur, Deux Tranchants", reference: "5.0203 / 5.0201", prix: "Prix sur demande", image: "photos/5.0203.jpg", description: "Éplucheur à double tranchant, manche synthétique noir ou rouge. Existe aussi en version dentée (5.0203.S / 5.0201.S)." },
        { nom: "Éplucheur Manche Bois", reference: "5.0109", prix: "Prix sur demande", image: "photos/5.0109.jpg", description: "Éplucheur à un tranchant pour droitier, manche en bois." },
        { nom: "Éplucheur Manche Bois, Deux Tranchants", reference: "5.0209", prix: "Prix sur demande", image: "photos/5.0209.jpg", description: "Éplucheur à double tranchant, manche en bois. Existe aussi en version dentée (5.0209.S)." },
        { nom: "Éplucheur «REX»", reference: "7.6070", prix: "Prix sur demande", image: "photos/7.6070.jpg", description: "Le légendaire éplucheur suisse en aluminium à lame pivotante. Lame de rechange disponible (7.6071)." },
        { nom: "Éplucheur «RAPID»", reference: "7.6070.7", prix: "Prix sur demande", image: "photos/7.6070.7.jpg", description: "Éplucheur ultra-léger à lame pivotante. Lame de rechange disponible (7.6071)." },
        { nom: "Coupe-Julienne «J-Star»", reference: "7.6072", prix: "Prix sur demande", image: "photos/7.6072.jpg", description: "Coupe-julienne à lame pivotante, tout inox. Parfait pour tailler légumes et crudités en fins bâtonnets." },
        { nom: "Éplucheur à Lame Pivotante Inox", reference: "7.6073.3 / 7.6073 / 7.6073.7", prix: "Prix sur demande", image: "photos/7.6073.3.jpg", description: "Éplucheur à lame pivotante en inox. Noir (7.6073.3), rouge (7.6073) ou blanc (7.6073.7). Lame de rechange 7.6073.03." },
        { nom: "Éplucheur Universel", reference: "7.6075", prix: "Prix sur demande", image: "photos/7.6075.jpg", description: "Éplucheur universel à lame pivotante inox, tranchant denté, double tranchant. Disponible en 6 coloris." },
        { nom: "Éplucheur, Tranchant Denté", reference: "7.6077", prix: "Prix sur demande", image: "photos/7.6077.jpg", description: "Éplucheur à lame inox dentée, double tranchant. Disponible en 6 coloris." },
        { nom: "Éplucheur à Tomates et Kiwis", reference: "7.6079", prix: "Prix sur demande", image: "photos/7.6079.jpg", description: "Éplucheur à lame pivotante inox dentée, double tranchant. Idéal pour les peaux fines (tomates, kiwis). 6 coloris." },
        { nom: "Mandoline «Handslicer» Complète", reference: "7.6078", prix: "Prix sur demande", image: "photos/7.6078.jpg", description: "Coupe-légumes complet avec 3 éléments en inox : trancheur double tranchant, julienne et râpe, plus porte-aliment de sécurité." },
        {
            nom: "Râpe de Cuisine, Gros Grain",
            reference: "7.6081.1",
            prix: "Prix sur demande",
            images: [
                "photos/7.6081.1.jpg",
                "photos/7.6081.1-protege.jpg"
            ],
            description: "Râpe de cuisine en inox à gros grain, pieds antidérapants et protection de lame incluse."
        },
        {
            nom: "Râpe de Cuisine, Grain Fin",
            reference: "7.6082.4",
            prix: "Prix sur demande",
            images: [
                "photos/7.6082.4.jpg",
                "photos/7.6082.4-protege.jpg"
            ],
            description: "Râpe de cuisine en inox à grain fin, pieds antidérapants et protection de lame incluse."
        },
        { nom: "Canneleur, Décorateur d'Agrumes", reference: "5.3403", prix: "Prix sur demande", image: "photos/5.3403.jpg", description: "Canneleur à agrumes, manche synthétique noir. Pour décorer citrons et oranges." },
        { nom: "Zesteur d'Agrumes", reference: "5.3503", prix: "Prix sur demande", image: "photos/5.3503.jpg", description: "Zesteur à agrumes, manche synthétique noir. Prélève finement les zestes." },
        { nom: "Vide-Pomme Ø 16 mm", reference: "5.3603.16", prix: "Prix sur demande", image: "photos/5.3603.16.jpg", description: "Vide-pomme en inox Ø 16 mm, manche synthétique noir." },
        { nom: "Canneleur Manche Bois", reference: "5.3400", prix: "Prix sur demande", image: "photos/5.3400.jpg", description: "Canneleur, décorateur d'agrumes avec manche en bois." },
        { nom: "Zesteur Manche Bois", reference: "5.3500", prix: "Prix sur demande", image: "photos/5.3500.jpg", description: "Zesteur d'agrumes avec manche en bois." },
        { nom: "Vide-Pomme Manche Bois Ø 16 mm", reference: "5.3609.16", prix: "Prix sur demande", image: "photos/5.3609.16.jpg", description: "Vide-pomme Ø 16 mm avec manche en bois laqué." },
        { nom: "Cuillère à Pommes Parisienne", reference: "7.6153.22", prix: "Prix sur demande", image: "photos/7.6153.22.jpg", description: "Cuillère parisienne en inox, 1 coupe Ø 22 mm. Pour billes de fruits et légumes." },
        { nom: "Cuillère Parisienne Double", reference: "7.6163 / 7.6160", prix: "Prix sur demande", image: "photos/7.6163.jpg", description: "Cuillère parisienne en inox, 2 coupes Ø 22 + 25 mm. Manche synthétique (7.6163) ou bois (7.6160)." },
        { nom: "Spatule Multi-Usages Flexible", reference: "7.6230 / 7.6233", prix: "Prix sur demande", image: "photos/7.6230.jpg", description: "Spatule flexible ajourée, lame 8 × 16 cm. Manche bois (7.6230) ou synthétique (7.6233)." },
        { nom: "Spatule Coudée Flexible", reference: "7.6251", prix: "Prix sur demande", image: "photos/7.6251.jpg", description: "Spatule coudée flexible, lame 8 × 11 cm, manche en palissandre." },
        { nom: "Ouvre-Boîtes Universel", reference: "7.6857 / 7.6857.3", prix: "Prix sur demande", images: ["photos/ouvre-boites-noir.jpg", "photos/ouvre-boites-rouge.jpg"], description: "Ouvre-boîtes universel robuste avec décapsuleur intégré. Manche synthétique antidérapant, disponible en noir (7.6857.3) ou rouge (7.6857)." },
        { nom: "Cisaille Universelle", reference: "7.6871.3 / 7.6875.3", prix: "Prix sur demande", image: "photos/7.6871.3.jpg", description: "Cisaille tout usage à ressort. Longueur totale 15 cm (7.6871.3) ou 19 cm (7.6875.3)." },
        { nom: "Ouvre-Bouteilles PET / Décapsuleur", reference: "7.6912 / 7.6912.3", prix: "Prix sur demande", image: "photos/7.6912.3.jpg", description: "Décapsuleur avec ouvre-bouteilles PET intégré. Rouge (7.6912) ou noir (7.6912.3)." },
        
        
        
        // Réintégré depuis l’ancien catalogue, disponibilité à confirmer.
        {
            "nom": "Cisaille à Volaille Démontable",
            "reference": "7.6350",
            "prix": "Prix sur demande",
            "image": "photos/7.6350.jpg",
            "description": "Cisaille à volaille en inox, longueur totale 25 cm, facilement démontable pour le nettoyage."
        },
        {
            "nom": "Masticateur, Cisaille à Viande",
            "reference": "7.6380",
            "prix": "Prix sur demande",
            "image": "photos/7.6380.jpg",
            "description": "Cisaille hachoir à viande incurvée en inox, longueur totale 18 cm. Vis et ressort de rechange disponibles."
        },
        {
            "nom": "Éplucheur Inox à Éjection",
            "reference": "7.6074",
            "prix": "Prix sur demande",
            "image": "photos/7.6074.jpg",
            "description": "Éplucheur tout inox qui rejette la peau vers l'arrière pendant l'épluchage."
        },
        {
            "nom": "Râpe à Fromage Inox",
            "reference": "7.6076",
            "prix": "Prix sur demande",
            "image": "photos/7.6076.jpg",
            "description": "Râpe à fromage compacte entièrement en inox."
        },
    ],
    accessoires: [
        {
            nom: "Victorinox Belt Hanger / Multiclip",
            reference: "4.1858",
            prix: "5 000 FCFA",
            image: "photos/4.1858.jpg",
            images: [
                "photos/4.1858.jpg",
                "photos/belt-hanger-porte.jpg",
                "photos/belt-hanger-chaine.jpg"
            ],
            video: "photos/belt-hanger-demo.mp4",
            description: "Le Belt Hanger Victorinox 4.1858 est un accessoire de port multifonction conçu pour garder vos clés ou votre couteau suisse toujours à portée de main. Grâce à son système d'attache robuste, il s'accroche facilement à une ceinture, un passant de pantalon ou un sac, tout en offrant un accès rapide et sécurisé. Équipé d'un clip de ceinture solide, d'un anneau porte-clés et d'un mousqueton, il offre plusieurs options d'attache selon l'usage, idéal pour porter un couteau suisse ou des clés sur soi, sans risque de les perdre.",
            caracteristiques: [
                "Acier inoxydable solide",
                "Fixation facile à la ceinture",
                "Mousqueton + anneau porte-clés",
                "Sécurise le couteau contre les pertes",
                "Design compact et léger",
                "Fabriqué en Suisse 🇨🇭"
            ]
        },
        {
            nom: "Étui-ceinture cuir marron",
            reference: "4.0545",
            prix: "15 000 FCFA",
            image: "photos/etui-ceinture-cuir-marron.jpg",
            description: "L’étui-ceinture Victorinox est le parfait complément de votre couteau suisse. C’est le moyen le plus pratique de transporter et de protéger votre couteau tout en le gardant à portée de main. Ainsi, vous serez toujours paré pour relever les défis du quotidien. Mettez donc votre ceinture et soyez prêt à jouer les héros.",
            caracteristiques: [
                "Étui-ceinture avec passe-ceinture",
                "Cuir marron, surpiqûres ton sur ton",
                "Bouton-pression au médaillon Victorinox",
                "Protège le couteau et le garde à portée de main",
                "Se porte directement à la ceinture"
            ]
        },
        {
            nom: "Étui-ceinture cuir noir",
            reference: "4.0521.3",
            prix: "15 000 FCFA",
            image: "photos/etui-ceinture-cuir-noir.jpg",
            description: "L’étui-ceinture Victorinox est le parfait complément de votre couteau suisse. C’est le moyen le plus pratique de transporter et de protéger votre couteau tout en le gardant à portée de main. Ainsi, vous serez toujours paré pour relever les défis du quotidien. Mettez donc votre ceinture et soyez prêt à jouer les héros.",
            caracteristiques: [
                "Étui-ceinture avec passe-ceinture",
                "Cuir noir, surpiqûres ton sur ton",
                "Bouton-pression au médaillon Victorinox",
                "Protège le couteau et le garde à portée de main",
                "Se porte directement à la ceinture"
            ]
        },
        {
            nom: "Étui-ceinture nylon",
            reference: "4.0545.3",
            prix: "15 000 FCFA",
            image: "photos/etui-ceinture-nylon.jpg",
            description: "Les outils d’exception ont besoin d’une protection d’exception, comme les couteaux de cuisine et leurs blocs de rangement, ou les boussoles avec leur boîtier résistant à la chaleur, à la neige et à l’humidité. Notre étui-ceinture en Nylon offre un moyen sûr et astucieux de ranger son couteau de poche Victorinox partout où vous partirez en déplacement. Conçu pour protéger parfaitement vos outils préférés, avec rembourrage supplémentaire, sa couleur noire classique avec son rebord gris apporte aussi une touche supplémentaire d’élégance.",
            caracteristiques: [
                "Étui-ceinture avec passe-ceinture intégré",
                "Nylon noir à rebord gris",
                "Rembourrage supplémentaire de protection",
                "Rangement sûr en déplacement",
                "Bouton-pression au médaillon Victorinox"
            ]
        },
        {
            nom: "Victorinox Nail Clipper",
            reference: "8.2055.C",
            prix: "7 000 FCFA",
            images: [
                "photos/nail-clipper.jpg",
                "photos/nail-clipper-usage.jpg"
            ],
            description: "Compact, élégant et extrêmement pratique, le coupe-ongles Victorinox 8.2055.C est conçu pour offrir une coupe nette et précise où que vous soyez. Fabriqué en acier inoxydable de haute qualité, il se replie facilement pour un transport sécurisé dans une poche, un sac ou un trousseau de clés.",
            caracteristiques: [
                "Acier inoxydable résistant à la corrosion",
                "Design compact et pliable",
                "Coupe précise et confortable",
                "Léger et facile à transporter",
                "Qualité suisse Victorinox 🇨🇭"
            ]
        },
        {
            nom: "Aiguiseur de Couteaux Deux Étapes, Disques Céramique",
            reference: "7.8721",
            prix: "15 000 FCFA",
            image: "photos/7.8721.jpg",
            images: [
                "photos/7.8721.jpg",
                "photos/aiguiseur-usage.jpg"
            ],
            video: "photos/aiguiseur-demo.mp4",
            description: "Aiguisez rapidement, facilement et en toute sécurité tous les couteaux à lame lisse de votre cuisine de manière optimale avec notre aiguiseur de couteaux. Conçu pour être manipulé de la façon la plus sûre possible, ce produit est idéal pour une utilisation domestique. Le design moderne comprend deux disques en céramique dont le fonctionnement compte deux étapes : le « pré-aiguisage » (qui conditionne la lame à l'affûtage) et l'« aiguisage de précision » (qui aiguise la lame). Il convient aux gauchers comme aux droitiers.",
            caracteristiques: [
                "Aiguisage en deux étapes : pré-aiguisage puis aiguisage de précision",
                "Deux disques en céramique haute performance",
                "Pour tous les couteaux de cuisine à lame lisse",
                "Utilisation simple, rapide et parfaitement sécurisée",
                "Convient aux gauchers comme aux droitiers",
                "Idéal pour un usage domestique"
            ],
            dimensions: "Deux disques en céramique · Pré-aiguisage + aiguisage de précision · Gauchers et droitiers"
        },
        { nom: "Fusil de Ménage Rond", reference: "7.8003 / 7.8013 / 7.8033", prix: "15 000 FCFA", image: "photos/7.8003.jpg", description: "Fusil de ménage rond, taille mi-fine. Longueurs disponibles : 18 cm (7.8003), 20 cm (7.8013) ou 23 cm (7.8033)." },
        
        { nom: "Fusil de Ménage Rond 20 cm", reference: "7.8213", prix: "21 000 FCFA", image: "photos/7.8213.jpg", description: "Fusil de ménage rond de 20 cm, taille mi-fine, manche synthétique." },
    
        
        // Réintégré depuis l’ancien catalogue, disponibilité à confirmer.
    ]
};

// =========================================
// INITIALISATION AU CHARGEMENT
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initScrollAnimations();
    initBackToTop();
    initContactForm();
    initProductPage();
    initOffres();
    initHeaderScroll();
});

// =========================================
// OFFRE DU MOMENT (AFFICHES), CARROUSEL + ZOOM
// =========================================
function initOffres() {
    const track = document.getElementById('offres-track');
    if (!track) return;

    // Défilement via les flèches
    const scrollByCard = (dir) => {
        const card = track.querySelector('.offre-card');
        const amount = card ? card.getBoundingClientRect().width + 26 : 340;
        track.scrollBy({ left: dir * amount, behavior: 'smooth' });
    };
    const prev = document.querySelector('.offres-prev');
    const next = document.querySelector('.offres-next');
    if (prev) prev.addEventListener('click', () => scrollByCard(-1));
    if (next) next.addEventListener('click', () => scrollByCard(1));

    // Masque les flèches en bout de course
    const updateNav = () => {
        const max = track.scrollWidth - track.clientWidth - 4;
        if (prev) prev.style.opacity = track.scrollLeft <= 4 ? '0' : '1';
        if (next) next.style.opacity = track.scrollLeft >= max ? '0' : '1';
    };
    track.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    updateNav();

    // Lightbox plein écran au clic sur une affiche
    let lb = document.querySelector('.offre-lightbox');
    if (!lb) {
        lb = document.createElement('div');
        lb.className = 'image-modal offre-lightbox';
        lb.style.zIndex = '10002';
        lb.innerHTML = `
            <span class="close-modal" aria-label="Fermer">&times;</span>
            <img class="modal-content" id="offre-lb-img" alt="Affiche promotionnelle Victorinox">
        `;
        document.body.appendChild(lb);
        lb.querySelector('.close-modal').addEventListener('click', (e) => { e.stopPropagation(); closeOffreLb(); });
        lb.addEventListener('click', (e) => { if (e.target === lb) closeOffreLb(); });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lb.classList.contains('open')) closeOffreLb();
        });
    }
    track.querySelectorAll('.offre-img-wrap').forEach(wrap => {
        const img = wrap.querySelector('img');
        wrap.addEventListener('click', () => {
            const lbImg = lb.querySelector('#offre-lb-img');
            lbImg.src = img.src;
            lbImg.alt = img.alt;
            lb.style.display = 'flex';
            lb.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    });
}

function closeOffreLb() {
    const lb = document.querySelector('.offre-lightbox');
    if (!lb) return;
    lb.style.display = 'none';
    lb.classList.remove('open');
    document.body.style.overflow = '';
}

// =========================================
// MENU MOBILE
// =========================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

// =========================================
// ANIMATIONS AU SCROLL (FADE UP)
// =========================================
function initScrollAnimations() {
    const elements = document.querySelectorAll('.fade-up');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay');
                if (delay) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, parseInt(delay));
                } else {
                    entry.target.classList.add('visible');
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => observer.observe(el));
}

// =========================================
// HEADER SCROLL EFFECT
// =========================================
function initHeaderScroll() {
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// =========================================
// BOUTON RETOUR EN HAUT
// =========================================
function initBackToTop() {
    const backBtn = document.getElementById('backToTop');
    if (backBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backBtn.style.display = 'flex';
            } else {
                backBtn.style.display = 'none';
            }
        });

        backBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// =========================================
// FORMULAIRE DE CONTACT (MAILTO)
// =========================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name')?.value.trim() || '';
        const email = document.getElementById('email')?.value.trim() || '';
        const subject = document.getElementById('subject')?.value.trim() || '';
        const message = document.getElementById('message')?.value.trim() || '';

        if (!name || !email || !subject || !message) {
            showFormMessage('Veuillez remplir tous les champs.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFormMessage('Veuillez entrer une adresse email valide.', 'error');
            return;
        }

        const btn = form.querySelector('button[type="submit"]');
        const btnLabel = btn ? btn.innerHTML : '';
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Envoi en cours...';
        }
        showFormMessage('Envoi de votre message...', 'success');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(form)
            });
            const data = await response.json();

            if (data.success) {
                showFormMessage('Merci ! Votre message a bien été envoyé. Notre équipe vous répondra rapidement.', 'success');
                form.reset();
            } else {
                showFormMessage("Une erreur est survenue lors de l'envoi. Réessayez ou contactez-nous par téléphone.", 'error');
            }
        } catch (err) {
            showFormMessage("Impossible d'envoyer le message. Vérifiez votre connexion internet et réessayez.", 'error');
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = btnLabel;
            }
        }
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(email);
}

function showFormMessage(msg, type) {
    const messageDiv = document.getElementById('formMessage');
    if (messageDiv) {
        messageDiv.innerHTML = `<div class="form-message ${type}">${msg}</div>`;
        setTimeout(() => {
            messageDiv.innerHTML = '';
        }, 5000);
    }
}

// =========================================
// OUTILS
// =========================================
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Prix « sur demande » (produits du catalogue sans tarif affiché)
function prixSurDemande(prod) {
    return !prod.prix || /(?:sur|à la) demande/i.test(prod.prix);
}

// Prix en nombre, pour le tri. « 15 000 FCFA » → 15000.
// Un produit sans tarif affiché part à l'infini : il se range après les autres.
function prixNumerique(prod) {
    if (prixSurDemande(prod)) return Infinity;
    const chiffres = String(prod.prix).replace(/\D/g, '');
    return chiffres ? parseInt(chiffres, 10) : Infinity;
}

// Du moins cher au plus cher, « prix sur demande » en dernier.
// On compare sans soustraire : Infinity - Infinity donnerait NaN et
// désordonnerait tous les produits sans tarif.
function comparerPrix(a, b) {
    const pa = prixNumerique(a);
    const pb = prixNumerique(b);
    if (pa === pb) return 0;
    return pa < pb ? -1 : 1;
}

// Lien d'achat WhatsApp avec message pré-rempli
function lienWhatsApp(prod) {
    const premierePhoto = (Array.isArray(prod.images) && prod.images[0]) || prod.image;
    const message = [
        'Bonjour l’équipe commerciale de Victorinox Sénégal by NGF,',
        '',
        'Je souhaite obtenir des informations et un devis pour le produit suivant :',
        prod.nom,
        prod.reference ? 'Référence : ' + prod.reference : '',
        !prixSurDemande(prod) ? 'Prix affiché : ' + prod.prix : '',
        prod.description || '',
        premierePhoto ? 'Photo du produit : ' + new URL(premierePhoto, 'https://coutellerie.ngf-groupe.com/').href : '',
        '',
        'Pourriez-vous me confirmer le prix, la disponibilité et les délais de livraison ?',
        '',
        'Je vous remercie par avance pour votre retour.',
        'Bien cordialement,'
    ].filter((line, index, lines) => line || index === 1 || lines[index - 1]).join('\n');
    return `https://wa.me/${WHATSAPP_ACHAT}?text=${encodeURIComponent(message)}`;
}

// =========================================
// PAGE PRODUITS - AFFICHAGE & FICHE DÉTAIL
// =========================================
function creerCarteProduit(prod) {
    const card = document.createElement('div');
    card.className = 'product-card fade-up';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    const medias = getProductMedias(prod);
    const thumb = medias.length ? (medias[0].poster || medias[0].src) : 'photos/logo.jpg';
    const mediaCount = medias.length;
    const hasVideo = medias.some(m => m.type === 'video');
    const badge = mediaCount > 1
        ? `<span class="product-media-badge">${hasVideo ? '<i class="fa-solid fa-video"></i> ' : '<i class="fa-solid fa-images"></i> '}${mediaCount}</span>`
        : '';

    card.innerHTML = `
        <div class="product-img-wrap">
            <img src="${thumb}" alt="${escapeHtml(prod.nom)}" loading="lazy" onerror="this.onerror=null;this.src='photos/logo.jpg'">
            ${badge}
        </div>
        <h3 class="product-title">${escapeHtml(prod.nom)}</h3>
        ${prod.reference ? `<p class="product-ref">Réf : ${escapeHtml(prod.reference)}</p>` : ''}
        <div class="product-bottom">
            <p class="product-price${prixSurDemande(prod) ? ' sur-demande' : ''}">${escapeHtml(prod.prix || 'Prix sur demande')}</p>
            ${prod.prixNote ? `<p class="product-price-note">${escapeHtml(prod.prixNote)}</p>` : ''}
            <span class="product-cta">Voir le produit <i class="fa-solid fa-arrow-right"></i></span>
        </div>
    `;

    card.addEventListener('click', () => openProductModal(prod));
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProductModal(prod);
        }
    });

    return card;
}

function initProductPage() {
    const container = document.getElementById('products-container');
    if (!container) return;

    const boutons = document.querySelectorAll('.cat-btn');
    const champRecherche = document.getElementById('product-search');
    const boutonEffacerRecherche = document.getElementById('clear-product-search');
    const statutRecherche = document.getElementById('product-search-status');
    let timerAffichage = null;

    const nomsCategories = {
        suisses: 'Couteaux suisses',
        swiss_cards: 'Swiss Cards',
        viande: 'Couteaux à viande',
        couteaux_cuisine: 'Couteaux de cuisine',
        cuisine: 'Cuisine & blocs',
        accessoires: 'Accessoires'
    };

    createProductModal();

    function animerApparition() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        container.querySelectorAll('.fade-up').forEach(el => {
            // Ce qui est déjà à l'écran s'affiche tout de suite : sinon
            // l'observateur ne se déclenche jamais pour ces fiches, qui
            // resteraient invisibles. Seul ce qui est plus bas patiente.
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('visible');
            } else {
                observer.observe(el);
            }
        });
    }

    function normaliserRecherche(valeur) {
        return String(valeur || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }

    function produitsCorrespondants(categorie, requete) {
        const recherche = normaliserRecherche(requete);
        const sources = recherche
            ? Object.entries(catalogueProduits).flatMap(([cle, produits]) =>
                produits.map(prod => ({ prod, cle })))
            : (catalogueProduits[categorie] || []).map(prod => ({ prod, cle: categorie }));

        return sources
            .filter(({ prod, cle }) => {
                if (!recherche) return true;
                const texte = [
                    prod.nom,
                    prod.reference,
                    prod.prix,
                    prod.description,
                    ...(prod.caracteristiques || []),
                    nomsCategories[cle] || cle
                ].join(' ');
                return normaliserRecherche(texte).includes(recherche);
            })
            .map(({ prod }) => prod)
            .sort(comparerPrix);
    }

    function afficherProduits(categorie, requete = '', reference = '') {
        clearTimeout(timerAffichage);
        container.innerHTML = '<div class="loading-spinner"><i class="fa-solid fa-circle-notch fa-spin"></i> Chargement...</div>';

        timerAffichage = setTimeout(() => {
            const recherche = normaliserRecherche(requete);
            const produits = produitsCorrespondants(categorie, recherche);
            container.innerHTML = '';

            if (statutRecherche) {
                if (recherche) {
                    statutRecherche.textContent = produits.length
                        ? `${produits.length} produit${produits.length > 1 ? 's' : ''} trouvé${produits.length > 1 ? 's' : ''} dans tout le catalogue.`
                        : `Aucun produit ne correspond à « ${requete.trim()} ». Essayez un autre nom ou une autre référence.`;
                } else {
                    const libelle = nomsCategories[categorie] || 'cette catégorie';
                    statutRecherche.textContent = `${produits.length} produit${produits.length > 1 ? 's' : ''} dans ${libelle}.`;
                }
            }

            if (!produits.length) {
                container.innerHTML = recherche
                    ? '<p class="no-products">Aucun produit ne correspond à votre recherche.</p>'
                    : '<p class="no-products">Aucun produit disponible dans cette catégorie pour le moment.</p>';
                return;
            }

            produits.forEach(prod => container.appendChild(creerCarteProduit(prod)));
            animerApparition();

            if (reference) {
                const produit = produits.find(prod => normaliserRecherche(prod.reference) === reference);
                if (produit) {
                    openProductModal(produit);
                    document.querySelector('.product-modal-close')?.focus({ preventScroll: true });
                }
            }
        }, 250);
    }

    function categorieActive() {
        const actif = document.querySelector('.cat-btn.active');
        return actif ? actif.getAttribute('data-cat') : 'suisses';
    }

    function synchroniserRecherche() {
        if (boutonEffacerRecherche && champRecherche) {
            boutonEffacerRecherche.hidden = !champRecherche.value.trim();
        }
    }

    if (champRecherche) {
        champRecherche.addEventListener('input', () => {
            synchroniserRecherche();
            afficherProduits(categorieActive(), champRecherche.value);
        });
        champRecherche.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && champRecherche.value) {
                champRecherche.value = '';
                synchroniserRecherche();
                afficherProduits(categorieActive());
            }
        });
    }

    if (boutonEffacerRecherche) {
        boutonEffacerRecherche.addEventListener('click', () => {
            if (!champRecherche) return;
            champRecherche.value = '';
            synchroniserRecherche();
            afficherProduits(categorieActive());
            champRecherche.focus();
        });
    }

    // Nombre de produits affiché sur chaque bouton de catégorie
    boutons.forEach(btn => {
        const cat = btn.getAttribute('data-cat');
        if (catalogueProduits[cat]) {
            const count = document.createElement('span');
            count.className = 'cat-count';
            count.textContent = catalogueProduits[cat].length;
            btn.appendChild(count);
        }
    });

    // Les liens depuis l'accueil peuvent indiquer le rayon et la fiche à ouvrir.
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('cat');
    if (catParam && catalogueProduits[catParam]) {
        boutons.forEach(b => b.classList.toggle('active', b.getAttribute('data-cat') === catParam));
    }
    afficherProduits(categorieActive(), '', normaliserRecherche(params.get('ref')));

    boutons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            boutons.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            if (champRecherche) {
                champRecherche.value = '';
                synchroniserRecherche();
            }
            afficherProduits(e.currentTarget.getAttribute('data-cat'));
        });
    });
}

// =========================================
// FICHE DÉTAIL PRODUIT (MODALE)
// =========================================
function createProductModal() {
    if (document.querySelector('.product-modal')) return;

    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'product-modal-title');
    modal.innerHTML = `
        <div class="product-modal-box">
            <button class="product-modal-close" aria-label="Fermer">&times;</button>
            <div class="product-modal-media">
                <div class="pm-carousel">
                    <div class="pm-track"></div>
                    <button class="pm-nav pm-prev" type="button" aria-label="Média précédent"><i class="fa-solid fa-chevron-left"></i></button>
                    <button class="pm-nav pm-next" type="button" aria-label="Média suivant"><i class="fa-solid fa-chevron-right"></i></button>
                    <div class="pm-dots"></div>
                </div>
            </div>
            <div class="product-modal-info">
                <h3 id="product-modal-title" class="pm-title"></h3>
                <p class="pm-ref"></p>
                <p class="pm-desc"></p>
                <ul class="pm-features"></ul>
                <p class="pm-dims"></p>
                <div class="pm-buy-row">
                    <div class="pm-price-wrap">
                        <p class="pm-price"></p>
                        <p class="pm-price-note"></p>
                    </div>
                    <a class="btn-whatsapp pm-buy" href="#" target="_blank" rel="noopener">
                        <i class="fa-brands fa-whatsapp"></i> Commander sur WhatsApp
                    </a>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    createZoomLightbox();

    const close = () => closeProductModal();
    modal.querySelector('.product-modal-close').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });

    // Navigation du carrousel (flèches précédent / suivant)
    modal.querySelector('.pm-prev').addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentCarousel) currentCarousel.prev();
    });
    modal.querySelector('.pm-next').addEventListener('click', (e) => {
        e.stopPropagation();
        if (currentCarousel) currentCarousel.next();
    });

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        const zoom = document.querySelector('.zoom-lightbox');
        const zoomOpen = zoom && zoom.classList.contains('open');

        if (e.key === 'Escape') {
            if (zoomOpen) closeZoom(); else close();
        } else if (!zoomOpen && currentCarousel) {
            if (e.key === 'ArrowLeft') currentCarousel.prev();
            else if (e.key === 'ArrowRight') currentCarousel.next();
        }
    });
}

// Contrôleur du carrousel actuellement affiché (pour clavier / flèches)
let currentCarousel = null;

// Construit la liste des médias d'un produit (images + vidéo éventuelle)
function getProductMedias(prod) {
    const medias = [];
    const imgs = (Array.isArray(prod.images) && prod.images.length)
        ? prod.images
        : (prod.image ? [prod.image] : []);
    imgs.forEach(src => medias.push({ type: 'image', src }));
    if (prod.video) medias.push({ type: 'video', src: prod.video, poster: imgs[0] || '' });
    return medias;
}

// Remplit le carrousel de la modale et renvoie un contrôleur { next, prev }
function buildCarousel(prod) {
    const modal = document.querySelector('.product-modal');
    const carousel = modal.querySelector('.pm-carousel');
    const track = modal.querySelector('.pm-track');
    const dotsWrap = modal.querySelector('.pm-dots');

    const medias = getProductMedias(prod);
    track.innerHTML = '';
    dotsWrap.innerHTML = '';
    track.style.transform = 'translateX(0)';

    medias.forEach((m, i) => {
        const slide = document.createElement('div');
        slide.className = 'pm-slide';
        if (m.type === 'video') {
            slide.innerHTML = `<video src="${m.src}" playsinline controls preload="metadata"${m.poster ? ` poster="${m.poster}"` : ''}></video>`;
        } else {
            slide.innerHTML = `<img src="${m.src}" alt="${escapeHtml(prod.nom)}" loading="lazy" onerror="this.onerror=null;this.src='photos/logo.jpg'">`;
        }
        track.appendChild(slide);

        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'pm-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Média ' + (i + 1));
        dotsWrap.appendChild(dot);
    });

    // Une seule image : pas de flèches ni de pastilles
    carousel.classList.toggle('single', medias.length <= 1);

    let index = 0;
    const go = (i) => {
        index = (i + medias.length) % medias.length;
        track.style.transform = `translateX(-${index * 100}%)`;
        dotsWrap.querySelectorAll('.pm-dot').forEach((d, di) => d.classList.toggle('active', di === index));
        track.querySelectorAll('video').forEach(v => v.pause());
    };

    dotsWrap.querySelectorAll('.pm-dot').forEach((d, di) => {
        d.addEventListener('click', (e) => { e.stopPropagation(); go(di); });
    });

    // Zoom plein écran au clic sur une image
    track.querySelectorAll('img').forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', () => openZoom(img.src, img.alt));
    });

    // Glissement tactile (swipe) sur mobile
    let startX = null;
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        startX = null;
    });

    return {
        next: () => go(index + 1),
        prev: () => go(index - 1),
        stop: () => track.querySelectorAll('video').forEach(v => v.pause())
    };
}

// =========================================
// AGRANDISSEMENT PHOTO (ZOOM PLEIN ÉCRAN)
// =========================================
function createZoomLightbox() {
    if (document.querySelector('.zoom-lightbox')) return;

    const zoom = document.createElement('div');
    zoom.className = 'image-modal zoom-lightbox';
    zoom.style.zIndex = '10001';
    zoom.innerHTML = `
        <span class="close-modal" aria-label="Fermer">&times;</span>
        <img class="modal-content" id="zoom-img" alt="Agrandissement de la photo">
    `;
    document.body.appendChild(zoom);

    zoom.querySelector('.close-modal').addEventListener('click', (e) => {
        e.stopPropagation();
        closeZoom();
    });
    zoom.addEventListener('click', (e) => {
        if (e.target === zoom) closeZoom();
    });
}

function openZoom(src, alt) {
    const zoom = document.querySelector('.zoom-lightbox');
    if (!zoom) return;
    const img = zoom.querySelector('#zoom-img');
    img.src = src;
    img.alt = alt || 'Agrandissement de la photo';
    zoom.style.display = 'flex';
    zoom.classList.add('open');
}

function closeZoom() {
    const zoom = document.querySelector('.zoom-lightbox');
    if (!zoom) return;
    zoom.style.display = 'none';
    zoom.classList.remove('open');
}

function openProductModal(prod) {
    const modal = document.querySelector('.product-modal');
    if (!modal) return;

    currentCarousel = buildCarousel(prod);

    modal.querySelector('.pm-title').textContent = prod.nom;
    const refEl = modal.querySelector('.pm-ref');
    refEl.textContent = prod.reference ? 'Réf : ' + prod.reference : '';
    refEl.style.display = prod.reference ? '' : 'none';
    const priceEl = modal.querySelector('.pm-price');
    priceEl.textContent = prod.prix || 'Prix sur demande';
    priceEl.classList.toggle('sur-demande', prixSurDemande(prod));

    const priceNoteEl = modal.querySelector('.pm-price-note');
    priceNoteEl.textContent = prod.prixNote || '';
    priceNoteEl.style.display = prod.prixNote ? '' : 'none';

    const descEl = modal.querySelector('.pm-desc');
    descEl.textContent = prod.description || '';
    descEl.style.display = prod.description ? '' : 'none';

    const featuresEl = modal.querySelector('.pm-features');
    const features = Array.isArray(prod.caracteristiques) ? prod.caracteristiques : [];
    featuresEl.innerHTML = features.map(f => `<li>${escapeHtml(f)}</li>`).join('');
    featuresEl.style.display = features.length ? '' : 'none';

    const dimsEl = modal.querySelector('.pm-dims');
    if (prod.dimensions) {
        dimsEl.innerHTML = `<i class="fa-solid fa-ruler-combined"></i> ${escapeHtml(prod.dimensions)}`;
        dimsEl.style.display = '';
    } else {
        dimsEl.style.display = 'none';
    }

    modal.querySelector('.pm-buy').href = lienWhatsApp(prod);

    modal.querySelector('.product-modal-box').scrollTop = 0;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.querySelector('.product-modal');
    if (!modal) return;
    if (currentCarousel) currentCarousel.stop();
    modal.classList.remove('open');
    document.body.style.overflow = '';
}

// Rafraîchir les animations après chargement
window.addEventListener('load', () => {
    initScrollAnimations();

    const elements = document.querySelectorAll('.fade-up');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            const delay = el.getAttribute('data-delay');
            if (delay) {
                setTimeout(() => el.classList.add('visible'), parseInt(delay));
            } else {
                el.classList.add('visible');
            }
        }
    });
});
