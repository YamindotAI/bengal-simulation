const historicalData = {

  modernBangladesh: {

    accessed: "August 17, 2026",

    metrics: [
      {
        key: "unemployment",
        label: "Unemployment",
        direction: "Lower is better",
        value: 3.35,
        decimals: 2,
        unit: "percent",
        year: 2023,
        source: "Bangladesh Bureau of Statistics, Labour Force Survey tables",
        url: "https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bbs/2024/12/eca101901c5f41329d08ce583e842be8.pdf"
      },
      {
        key: "poverty",
        label: "National poverty rate",
        direction: "Lower is better",
        value: 18.7,
        decimals: 1,
        unit: "percent",
        year: 2022,
        source: "Bangladesh Bureau of Statistics, HIES 2022",
        url: "https://file.portal.gov.bd/uploads/e5e7ab98-01a1-4201-aed7-938bac247de3/659/fea/716/659fea716a8f4036787088.pdf"
      },
      {
        key: "gdpPpp",
        label: "GDP per person · PPP",
        direction: "Current international dollars",
        value: 9747,
        decimals: 0,
        unit: "currency",
        year: 2024,
        source: "World Bank, GDP per capita, PPP (current international $)",
        url: "https://data.worldbank.org/indicator/NY.GDP.PCAP.PP.CD?locations=BD"
      },
      {
        key: "manufacturing",
        label: "Manufacturing value added",
        direction: "Share of GDP",
        value: 22,
        decimals: 1,
        unit: "percent",
        year: 2024,
        source: "World Bank, manufacturing value added (% of GDP)",
        url: "https://data.worldbank.org/indicator/NV.IND.MANF.ZS?locations=BD"
      }
    ],

    model: {
      weights: {
        harmAvoided: 0.45,
        reinvestment: 0.35,
        socialInvestment: 0.20
      },
      effects: {
        unemployment: -0.45,
        poverty: -0.65,
        gdpPpp: 0.90,
        manufacturingPoints: 12
      },
      sensitivityBands: {
        unemployment: [0.80, 1.25],
        poverty: [0.80, 1.20],
        gdpPpp: [0.85, 1.15],
        manufacturing: [0.90, 1.10]
      }
    }

  },

  presets: {

    baseline: {
      tax: 15,
      exports: 15,
      imports: 15,
      war: 0,
      inflation: 10,
      wages: 55
    },

    colonial: {
      tax: 55,
      exports: 50,
      imports: 65,
      war: 20,
      inflation: 35,
      wages: 20
    },

    wartime: {
      tax: 60,
      exports: 75,
      imports: 55,
      war: 85,
      inflation: 85,
      wages: 10
    },

    custom: {
      tax: 40,
      exports: 40,
      imports: 40,
      war: 30,
      inflation: 30,
      wages: 30
    }

  },


  timeline: [

    {
      year: "1700s",
      title: "A major textile region",
      description:
        "Bengal was internationally known for cotton textiles, including exceptionally fine muslin associated with Dhaka."
    },

    {
      year: "1757",
      title: "Company political power expands",
      description:
        "The Battle of Plassey became an important turning point in the East India Company's political influence in Bengal."
    },

    {
      year: "1793",
      title: "Permanent Settlement",
      description:
        "The colonial land-revenue system permanently fixed government revenue assessments with zamindars while reshaping relationships between landlords and cultivators."
    },

    {
      year: "1800s",
      title: "Industrial competition",
      description:
        "Mechanized British textile manufacturing increasingly competed with South Asian handloom production as global trade patterns changed."
    },

    {
      year: "1943",
      title: "Bengal Famine",
      description:
        "Bengal experienced a catastrophic famine during World War II. Scholars continue to debate the relative roles of food supply, wartime disruption, inflation, policy, distribution, and entitlement failure."
    }

  ],


  knowledge: [

    {
      icon: "🌾",
      title: "Food availability ≠ food access",
      description:
        "A society can contain food while individual households are unable to obtain enough of it. Prices, wages, employment, distribution, and access all matter."
    },

    {
      icon: "৳",
      title: "Purchasing power matters",
      description:
        "If rice prices rise much faster than worker wages, the amount of food a household can purchase falls even if that worker's nominal income increases."
    },

    {
      icon: "🧵",
      title: "Industry connects to food",
      description:
        "A decline in an industry can reduce employment and income. That can then reduce workers' ability to purchase food, connecting industrial change to food security."
    },

    {
      icon: "⚓",
      title: "Trade creates distribution effects",
      description:
        "Exports can produce revenue and connect regions to global markets, but who receives the benefits and what remains available locally can matter enormously."
    }

  ],


  sources: [

    {
      type: "BOOK",
      title:
        "Poverty and Famines: An Essay on Entitlement and Deprivation",
      author:
        "Amartya Sen, 1981",
      url:
        "https://global.oup.com/academic/product/poverty-and-famines-9780198284635"
    },

    {
      type: "PRIMARY REPORT",
      title:
        "Famine Inquiry Commission — Report on Bengal",
      author:
        "Government of India, 1945",
      url:
        "https://archive.org/details/in.ernet.dli.2015.98599"
    },

    {
      type: "BOOK",
      title:
        "Churchill's Secret War",
      author:
        "Madhusree Mukerjee, 2010",
      url:
        "https://www.basicbooks.com/titles/madhusree-mukerjee/churchills-secret-war/9780465022601/"
    },

    {
      type: "BOOK",
      title:
        "Late Victorian Holocausts",
      author:
        "Mike Davis, 2001",
      url:
        "https://www.versobooks.com/products/2311-late-victorian-holocausts"
    },

    {
      type: "ECONOMIC HISTORY",
      title:
        "Identifying the woes of the cotton textile industry in Bengal",
      author:
        "Economic History Review",
      url:
        "https://onlinelibrary.wiley.com/doi/10.1111/j.1468-0289.2009.00444.x"
    },

    {
      type: "REFERENCE",
      title:
        "Permanent Settlement",
      author:
        "Banglapedia",
      url:
        "https://en.banglapedia.org/index.php/Permanent_Settlement,_The"
    }

  ]

};
