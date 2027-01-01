// Generiert aus den Original-Karten (Asien 1/2) – Pixelkoordinaten auf karte.png (812x901)
const KARTE = { w: 812, h: 901 };
const SETS = {
 "asien1": {
  "title": "Asien 1: Länder, Hauptstädte und wichtige Städte",
  "categories": [
   {
    "id": "land",
    "name": "Länder",
    "color": "#2e7d32",
    "terms": [
     {
      "name": "Afghanistan",
      "info": "Hauptstadt: Kabul",
      "x": 232.3,
      "y": 345.7
     },
     {
      "name": "Aserbaidschan",
      "info": "Hauptstadt: Baku",
      "x": 107.1,
      "y": 307.2
     },
     {
      "name": "Bangladesh",
      "info": "Hauptstadt: Dhaka",
      "x": 388.8,
      "y": 427.0
     },
     {
      "name": "Bhutan",
      "info": "Hauptstadt: Thimphu",
      "x": 383.6,
      "y": 396.7
     },
     {
      "name": "China",
      "info": "Hauptstadt: Peking/Beijing",
      "x": 446.7,
      "y": 336.6
     },
     {
      "name": "Hongkong",
      "info": "Sonderverwaltungszone Chinas",
      "x": 536,
      "y": 429,
      "inSea": true
     },
     {
      "name": "Iran",
      "info": "Hauptstadt: Teheran",
      "x": 151.5,
      "y": 364.2
     },
     {
      "name": "Indien",
      "info": "Hauptstadt: New Delhi",
      "x": 320.3,
      "y": 440.7
     },
     {
      "name": "Japan",
      "info": "Hauptstadt: Tokyo",
      "x": 639.0,
      "y": 311.2
     },
     {
      "name": "Kambodscha",
      "info": "Hauptstadt: Phnom Penh",
      "x": 492.9,
      "y": 506.7
     },
     {
      "name": "Kasachstan",
      "info": "Hauptstadt: Astana",
      "x": 199.5,
      "y": 243.7
     },
     {
      "name": "Kirgistan",
      "info": "Hauptstadt: Bischkek",
      "x": 262.1,
      "y": 290.3
     },
     {
      "name": "Laos",
      "info": "Hauptstadt: Vientiane",
      "x": 474.8,
      "y": 455.5
     },
     {
      "name": "Malaysia",
      "info": "Hauptstadt: Kuala Lumpur",
      "x": 480.4,
      "y": 578.0
     },
     {
      "name": "Malediven",
      "info": "Hauptstadt: Malé",
      "x": 294,
      "y": 582,
      "inSea": true
     },
     {
      "name": "Mongolei",
      "info": "Hauptstadt: Ulan Bator",
      "x": 403.1,
      "y": 246.3
     },
     {
      "name": "Nepal",
      "info": "Hauptstadt: Kathmandu",
      "x": 342.7,
      "y": 390.8
     },
     {
      "name": "Nordkorea",
      "info": "Hauptstadt: Pjöngjang",
      "x": 559.3,
      "y": 285.4
     },
     {
      "name": "Myanmar",
      "info": "Hauptstadt: Naypyidaw",
      "x": 427.4,
      "y": 444.3
     },
     {
      "name": "Pakistan",
      "info": "Hauptstadt: Islamabad",
      "x": 247.8,
      "y": 375.9
     },
     {
      "name": "Philippinen",
      "info": "Hauptstadt: Manila",
      "x": 597,
      "y": 501,
      "inSea": true
     },
     {
      "name": "Russland",
      "info": "Hauptstadt: Moskau",
      "x": 304.1,
      "y": 142.4
     },
     {
      "name": "Singapur",
      "info": "Stadtstaat",
      "x": 492.5,
      "y": 594.0
     },
     {
      "name": "Sri Lanka",
      "info": "Hauptstadt: Sri Jayawardenepura Kotte",
      "x": 341.7,
      "y": 546.1
     },
     {
      "name": "Südkorea",
      "info": "Hauptstadt: Seoul",
      "x": 577.8,
      "y": 314.5
     },
     {
      "name": "Tadschikistan",
      "info": "Hauptstadt: Duschanbe",
      "x": 245.8,
      "y": 308.1
     },
     {
      "name": "Taiwan",
      "info": "Hauptstadt: Taipeh",
      "x": 575.1,
      "y": 415.1
     },
     {
      "name": "Thailand",
      "info": "Hauptstadt: Bangkok",
      "x": 464.2,
      "y": 486.8
     },
     {
      "name": "Turkmenistan",
      "info": "Hauptstadt: Aşgabat",
      "x": 173.2,
      "y": 311.7
     },
     {
      "name": "Usbekistan",
      "info": "Hauptstadt: Taschkent",
      "x": 195.9,
      "y": 287.6
     },
     {
      "name": "Vietnam",
      "info": "Hauptstadt: Hanoi",
      "x": 495.5,
      "y": 479.0
     },
     {
      "name": "Australien",
      "info": "Hauptstadt: Canberra",
      "x": 660.9,
      "y": 806.0
     },
     {
      "name": "Irak",
      "info": "Hauptstadt: Bagdad",
      "x": 90.0,
      "y": 361.3
     },
     {
      "name": "Jemen",
      "info": "Hauptstadt: Sanaa",
      "x": 128.6,
      "y": 490.2
     },
     {
      "name": "Syrien",
      "info": "Hauptstadt: Damaskus",
      "x": 57.3,
      "y": 346.6
     },
     {
      "name": "Jordanien",
      "info": "Hauptstadt: Amman",
      "x": 49.9,
      "y": 373.7
     },
     {
      "name": "Dubai",
      "info": "Stadt in den Vereinigten Arabischen Emiraten (Legende: Nr. 37 bei den Ländern)",
      "x": 168.7,
      "y": 417.5
     },
     {
      "name": "Indonesien",
      "info": "Hauptstadt: Jakarta",
      "x": 574,
      "y": 622,
      "inSea": true
     }
    ]
   },
   {
    "id": "stadt",
    "name": "Hauptstädte & wichtige Städte",
    "color": "#c62828",
    "terms": [
     {
      "name": "Kabul",
      "info": "Hauptstadt von Afghanistan",
      "x": 240.6,
      "y": 340.7
     },
     {
      "name": "Peking/Beijing",
      "info": "Hauptstadt von China",
      "x": 499.5,
      "y": 292.8
     },
     {
      "name": "Shanghai",
      "info": "Grösste Stadt Chinas",
      "x": 557.4,
      "y": 357.8
     },
     {
      "name": "Lhasa",
      "info": "Stadt in Tibet (China)",
      "x": 382.7,
      "y": 378.3
     },
     {
      "name": "Teheran",
      "info": "Hauptstadt von Iran",
      "x": 134.5,
      "y": 340.4
     },
     {
      "name": "New Delhi",
      "info": "Hauptstadt von Indien",
      "x": 299.3,
      "y": 391.1
     },
     {
      "name": "Mumbai",
      "info": "Grösste Stadt Indiens",
      "x": 284,
      "y": 462,
      "inSea": true
     },
     {
      "name": "Kalkutta",
      "info": "Stadt in Indien",
      "x": 371.3,
      "y": 432.0
     },
     {
      "name": "Tokyo",
      "info": "Hauptstadt von Japan",
      "x": 649.6,
      "y": 316.6
     },
     {
      "name": "Kuala Lumpur",
      "info": "Hauptstadt von Malaysia",
      "x": 478.7,
      "y": 581.1
     },
     {
      "name": "Ulan Bator",
      "info": "Hauptstadt der Mongolei",
      "x": 419.0,
      "y": 237.1
     },
     {
      "name": "Kathmandu",
      "info": "Hauptstadt von Nepal",
      "x": 351.2,
      "y": 395.3
     },
     {
      "name": "Pjöngjang",
      "info": "Hauptstadt von Nordkorea",
      "x": 555.1,
      "y": 296.2
     },
     {
      "name": "Islamabad",
      "info": "Hauptstadt von Pakistan",
      "x": 265.8,
      "y": 348.9
     },
     {
      "name": "Manila",
      "info": "Hauptstadt der Philippinen",
      "x": 592.3,
      "y": 488.0
     },
     {
      "name": "Moskau",
      "info": "Hauptstadt von Russland",
      "x": 31.5,
      "y": 194.6
     },
     {
      "name": "Jakutsk",
      "info": "Stadt in Sibirien (Russland)",
      "x": 449.4,
      "y": 120.6
     },
     {
      "name": "Novosibirsk",
      "info": "Stadt in Sibirien (Russland)",
      "x": 269.4,
      "y": 192.3
     },
     {
      "name": "Wolgograd",
      "info": "Stadt in Russland",
      "x": 77.7,
      "y": 245.4
     },
     {
      "name": "Norilsk",
      "info": "Stadt in Nordsibirien (Russland)",
      "x": 232.5,
      "y": 88.5
     },
     {
      "name": "St. Petersburg",
      "info": "Stadt in Russland",
      "x": 10,
      "y": 166,
      "outside": true
     },
     {
      "name": "Seoul",
      "info": "Hauptstadt von Südkorea",
      "x": 567.7,
      "y": 307.1
     },
     {
      "name": "Bangkok",
      "info": "Hauptstadt von Thailand",
      "x": 463.8,
      "y": 498.4
     },
     {
      "name": "Hanoi",
      "info": "Hauptstadt von Vietnam",
      "x": 487.4,
      "y": 442.0
     },
     {
      "name": "Canberra",
      "info": "Hauptstadt von Australien",
      "x": 702.9,
      "y": 892.1
     },
     {
      "name": "Sydney",
      "info": "Grösste Stadt Australiens",
      "x": 721.9,
      "y": 882.3
     },
     {
      "name": "Bagdad",
      "info": "Hauptstadt von Irak",
      "x": 94.1,
      "y": 358.9
     },
     {
      "name": "Sanaa",
      "info": "Hauptstadt von Jemen",
      "x": 104.6,
      "y": 490.6
     },
     {
      "name": "Damaskus",
      "info": "Hauptstadt von Syrien",
      "x": 45.0,
      "y": 357.7
     },
     {
      "name": "Jakarta",
      "info": "Hauptstadt von Indonesien",
      "x": 510.7,
      "y": 652.1
     }
    ]
   }
  ]
 },
 "asien2": {
  "title": "Asien 2: Grossräume, Gewässer und Gebirge",
  "categories": [
   {
    "id": "grossraum",
    "name": "A) Grossräume",
    "color": "#e65100",
    "terms": [
     {
      "name": "Hochland von Tibet",
      "info": "Grossraum (I)",
      "x": 361.5,
      "y": 361.6,
      "poly": [
       [
        279.3,
        331.1
       ],
       [
        331.7,
        348.6
       ],
       [
        366.6,
        368.8
       ],
       [
        401.9,
        384.1
       ],
       [
        427.5,
        368.3
       ],
       [
        398.9,
        346.7
       ],
       [
        351.6,
        344.3
       ],
       [
        302.7,
        332.3
       ]
      ]
     },
     {
      "name": "Mandschurei",
      "info": "Grossraum (II)",
      "x": 516.5,
      "y": 229.8,
      "poly": [
       [
        466.2,
        195.1
       ],
       [
        493.5,
        213.0
       ],
       [
        549.8,
        240.8
       ],
       [
        540.8,
        265.4
       ],
       [
        498.7,
        258.5
       ],
       [
        470.5,
        229.3
       ]
      ]
     },
     {
      "name": "Mittelsibirisches Bergland",
      "info": "Grossraum (III)",
      "x": 299.9,
      "y": 112.0,
      "poly": [
       [
        245.3,
        67.5
       ],
       [
        286.4,
        91.3
       ],
       [
        310.9,
        118.6
       ],
       [
        314.5,
        149.4
       ],
       [
        274.1,
        137.4
       ],
       [
        245.6,
        110.4
       ],
       [
        236.4,
        82.9
       ]
      ]
     },
     {
      "name": "Westsibirisches Tiefland",
      "info": "Grossraum (IV)",
      "x": 185.7,
      "y": 139.6,
      "poly": [
       [
        163.2,
        85.2
       ],
       [
        159.0,
        115.5
       ],
       [
        142.9,
        142.4
       ],
       [
        152.8,
        166.0
       ],
       [
        174.5,
        181.1
       ],
       [
        207.2,
        165.6
       ],
       [
        227.4,
        140.3
       ],
       [
        220.5,
        113.1
       ]
      ]
     },
     {
      "name": "Wüste Gobi",
      "info": "Grossraum (V)",
      "x": 422.5,
      "y": 265.5,
      "poly": [
       [
        365.2,
        239.2
       ],
       [
        408.6,
        259.0
       ],
       [
        434.2,
        280.1
       ],
       [
        435.6,
        296.2
       ],
       [
        454.7,
        278.1
       ],
       [
        448.9,
        254.8
       ],
       [
        419.2,
        236.4
       ],
       [
        374.4,
        224.1
       ]
      ]
     },
     {
      "name": "Wüste Thar / Grosse indische Wüste",
      "info": "Grossraum (VI)",
      "x": 258.5,
      "y": 403.7,
      "poly": [
       [
        253.8,
        391.7
       ],
       [
        264.5,
        403.7
       ],
       [
        263.1,
        415.3
       ],
       [
        255.0,
        419.1
       ],
       [
        249.8,
        403.6
       ],
       [
        251.4,
        395.7
       ]
      ]
     }
    ]
   },
   {
    "id": "gewaesser",
    "name": "B) Gewässer",
    "color": "#1e88e5",
    "terms": [
     {
      "name": "Aralsee",
      "info": "See",
      "x": 168.0,
      "y": 270.3,
      "poly": [
       [
        162.0,
        260.6
       ],
       [
        169.2,
        264.5
       ],
       [
        168.0,
        273.8
       ],
       [
        161.6,
        270.2
       ]
      ]
     },
     {
      "name": "Baikalsee",
      "info": "See",
      "x": 399.3,
      "y": 195.6,
      "poly": [
       [
        395.5,
        180.3
       ],
       [
        403.5,
        191.3
       ],
       [
        398.3,
        207.5
       ],
       [
        391.5,
        212.9
       ],
       [
        390.0,
        200.5
       ],
       [
        393.8,
        188.3
       ]
      ]
     },
     {
      "name": "Brahmaputra",
      "info": "Fluss, 2998 km",
      "x": 397.4,
      "y": 405.1,
      "path": [
       [
        403.8,
        380.1
       ],
       [
        409.7,
        396.5
       ],
       [
        395.2,
        409.4
       ],
       [
        393.6,
        417.6
       ],
       [
        385.4,
        421.6
       ]
      ]
     },
     {
      "name": "Ganges",
      "info": "Fluss, 2511 km",
      "x": 346.4,
      "y": 409.4,
      "path": [
       [
        309.5,
        384.1
       ],
       [
        325.9,
        402.3
       ],
       [
        344.2,
        413.5
       ],
       [
        353.9,
        414.9
       ],
       [
        378.5,
        431.6
       ]
      ]
     },
     {
      "name": "Huang He / Gelber Fluss",
      "info": "Fluss, 5464 km",
      "x": 460.1,
      "y": 323.5,
      "path": [
       [
        397.2,
        343.2
       ],
       [
        427.8,
        321.3
       ],
       [
        442.0,
        291.7
       ],
       [
        466.0,
        293.8
       ],
       [
        476.7,
        317.8
       ],
       [
        488.5,
        333.5
       ],
       [
        506.3,
        334.4
       ],
       [
        533.5,
        331.0
       ]
      ]
     },
     {
      "name": "Indus",
      "info": "Fluss, 3180 km",
      "x": 270.4,
      "y": 379.8,
      "path": [
       [
        320.2,
        363.8
       ],
       [
        281.2,
        339.2
       ],
       [
        258.7,
        345.9
       ],
       [
        253.2,
        387.6
       ],
       [
        247.5,
        418.6
       ]
      ]
     },
     {
      "name": "Jangtsekiang",
      "info": "Fluss, 6380 km",
      "x": 483.6,
      "y": 371.2,
      "path": [
       [
        368.7,
        358.8
       ],
       [
        421.6,
        360.2
       ],
       [
        459.9,
        373.4
       ],
       [
        476.3,
        378.0
       ],
       [
        505.4,
        371.6
       ],
       [
        524.0,
        355.0
       ],
       [
        556.4,
        355.6
       ]
      ]
     },
     {
      "name": "Jenissei",
      "info": "Fluss, 4092 km",
      "x": 279.5,
      "y": 152.5,
      "path": [
       [
        330.1,
        206.7
       ],
       [
        306.7,
        166.1
       ],
       [
        274.4,
        145.1
       ],
       [
        237.6,
        111.5
       ],
       [
        214.5,
        99.4
       ]
      ]
     },
     {
      "name": "Lena",
      "info": "Fluss, 4400 km",
      "x": 431.7,
      "y": 123.9,
      "path": [
       [
        460.3,
        187.5
       ],
       [
        453.9,
        154.3
       ],
       [
        439.8,
        126.6
       ],
       [
        414.3,
        95.1
       ],
       [
        384.8,
        68.4
       ],
       [
        364.7,
        51.1
       ]
      ]
     },
     {
      "name": "Ob",
      "info": "Fluss, 3650 km",
      "x": 222.9,
      "y": 168.4,
      "path": [
       [
        286.0,
        216.3
       ],
       [
        248.7,
        193.8
       ],
       [
        207.2,
        165.6
       ],
       [
        187.0,
        150.9
       ],
       [
        171.8,
        140.0
       ],
       [
        164.9,
        122.2
       ]
      ]
     },
     {
      "name": "Mekong",
      "info": "Fluss",
      "x": 464.6,
      "y": 433.8,
      "path": [
       [
        387.3,
        352.9
       ],
       [
        427.5,
        368.3
       ],
       [
        450.8,
        396.6
       ],
       [
        461.5,
        433.8
       ],
       [
        484.9,
        478.1
       ],
       [
        494.2,
        511.5
       ],
       [
        499.7,
        527.3
       ]
      ]
     },
     {
      "name": "Euphrat",
      "info": "Fluss",
      "x": 78.4,
      "y": 346.4,
      "path": [
       [
        57.7,
        321.2
       ],
       [
        68.0,
        331.9
       ],
       [
        69.3,
        346.5
       ],
       [
        73.7,
        361.2
       ],
       [
        92.6,
        365.7
       ],
       [
        115.7,
        372.5
       ]
      ]
     },
     {
      "name": "Tigris",
      "info": "Fluss",
      "x": 90.5,
      "y": 346.2,
      "path": [
       [
        75.8,
        320.9
       ],
       [
        77.1,
        331.9
       ],
       [
        87.2,
        342.6
       ],
       [
        94.5,
        357.4
       ],
       [
        115.7,
        372.5
       ]
      ]
     }
    ]
   },
   {
    "id": "meer",
    "name": "C) Meeresteile",
    "color": "#00838f",
    "terms": [
     {
      "name": "Arabisches Meer",
      "info": "Meeresteil (A)",
      "x": 231.3,
      "y": 507.0
     },
     {
      "name": "Beringmeer mit Beringstrasse",
      "info": "Meeresteil (B)",
      "x": 782.6,
      "y": 129.3
     },
     {
      "name": "Golf von Bengalen",
      "info": "Meeresteil (C)",
      "x": 382.0,
      "y": 489.7
     },
     {
      "name": "Indischer Ozean",
      "info": "Meeresteil (D)",
      "x": 294.9,
      "y": 754.7
     },
     {
      "name": "Kaspisches Meer",
      "info": "Meeresteil (E)",
      "x": 125.8,
      "y": 294.9
     },
     {
      "name": "Marianengraben",
      "info": "-11 km tiefste Stelle der Weltmeere (F)",
      "x": 731.3,
      "y": 509.9
     },
     {
      "name": "Pazifik",
      "info": "Meeresteil (G)",
      "x": 772,
      "y": 432,
      "outside": true
     },
     {
      "name": "Persischer Golf",
      "info": "Meeresteil (H)",
      "x": 147.5,
      "y": 408.5
     },
     {
      "name": "Ostchinesisches Meer",
      "info": "Meeresteil (I)",
      "x": 586.0,
      "y": 382.4
     },
     {
      "name": "Südchinesisches Meer",
      "info": "Meeresteil (K)",
      "x": 550.4,
      "y": 502.1
     }
    ]
   },
   {
    "id": "gebirge",
    "name": "D) Gebirge",
    "color": "#7b1fa2",
    "terms": [
     {
      "name": "Himalaya",
      "info": "Mt. Everest 8848 m ü.M. – höchster Berg der Erde (a)",
      "x": 346.8,
      "y": 385.0,
      "poly": [
       [
        272.2,
        338.6
       ],
       [
        307.0,
        372.4
       ],
       [
        338.6,
        389.5
       ],
       [
        374.4,
        396.7
       ],
       [
        407.0,
        392.4
       ],
       [
        405.6,
        376.1
       ],
       [
        383.7,
        383.9
       ],
       [
        356.0,
        396.8
       ],
       [
        321.0,
        379.5
       ],
       [
        284.8,
        355.7
       ]
      ]
     },
     {
      "name": "K2",
      "info": "8611 m ü.M. – zweithöchster Berg der Erde (b)",
      "x": 282.5,
      "y": 332.3
     },
     {
      "name": "Hindukusch",
      "info": "7690 m ü.M. (c)",
      "x": 237.7,
      "y": 332.0,
      "poly": [
       [
        248.6,
        324.3
       ],
       [
        219.9,
        336.4
       ],
       [
        207.5,
        350.3
       ],
       [
        220.9,
        340.7
       ],
       [
        240.8,
        332.1
       ]
      ]
     },
     {
      "name": "Ural",
      "info": "1894 m – Grenze Asien–Europa (d)",
      "x": 133.0,
      "y": 157.1,
      "poly": [
       [
        141.8,
        101.9
       ],
       [
        127.5,
        130.2
       ],
       [
        134.1,
        160.3
       ],
       [
        139.3,
        183.3
       ],
       [
        145.2,
        213.4
       ],
       [
        136.0,
        219.8
       ],
       [
        138.8,
        190.9
       ],
       [
        135.5,
        156.6
       ],
       [
        133.9,
        122.9
       ]
      ]
     },
     {
      "name": "Kaukasus",
      "info": "Gebirge (e)",
      "x": 88.8,
      "y": 287.6,
      "poly": [
       [
        39.6,
        270.7
       ],
       [
        71.1,
        285.1
       ],
       [
        108.0,
        298.6
       ],
       [
        112.5,
        305.7
       ],
       [
        81.6,
        298.5
       ],
       [
        50.3,
        281.9
       ]
      ]
     },
     {
      "name": "Altai",
      "info": "Gebirge (f)",
      "x": 312.3,
      "y": 231.2,
      "poly": [
       [
        288.8,
        216.1
       ],
       [
        307.3,
        235.7
       ],
       [
        325.4,
        237.6
       ],
       [
        314.1,
        227.0
       ],
       [
        295.7,
        219.4
       ]
      ]
     },
     {
      "name": "Karakorum",
      "info": "Gebirge (g)",
      "x": 283.2,
      "y": 335.3,
      "poly": [
       [
        276.3,
        330.9
       ],
       [
        286.5,
        337.1
       ],
       [
        294.1,
        343.9
       ],
       [
        281.1,
        327.3
       ]
      ]
     },
     {
      "name": "Kamtschatka",
      "info": "Gebirge (h)",
      "x": 647.2,
      "y": 159.6,
      "poly": [
       [
        628.5,
        116.7
       ],
       [
        636.3,
        154.7
       ],
       [
        653.5,
        187.8
       ],
       [
        659.0,
        196.8
       ],
       [
        665.2,
        164.5
       ],
       [
        664.6,
        141.2
       ]
      ]
     },
     {
      "name": "Taurus",
      "info": "Gebirge (i)",
      "x": 23.3,
      "y": 331.0,
      "poly": [
       [
        40.0,
        325.5
       ],
       [
        23.3,
        331.0
       ],
       [
        8.0,
        337.3
       ],
       [
        11.2,
        333.6
       ],
       [
        31.6,
        327.4
       ]
      ]
     },
     {
      "name": "Pontisches Gebirge",
      "info": "Gebirge (j)",
      "x": 49.9,
      "y": 304.5,
      "poly": [
       [
        70.2,
        298.9
       ],
       [
        50.2,
        306.7
       ],
       [
        32.5,
        311.2
       ],
       [
        43.8,
        304.5
       ],
       [
        61.8,
        301.1
       ]
      ]
     },
     {
      "name": "Zagrosgebirge",
      "info": "Gebirge (k)",
      "x": 118.4,
      "y": 368.9,
      "poly": [
       [
        89.2,
        331.7
       ],
       [
        110.5,
        357.8
       ],
       [
        138.1,
        382.7
       ],
       [
        149.7,
        398.0
       ],
       [
        135.5,
        386.5
       ],
       [
        114.7,
        365.2
       ],
       [
        96.3,
        342.6
       ]
      ]
     }
    ]
   }
  ]
 }
};
