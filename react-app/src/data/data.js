
const universitiesData = [
  {
    id: "rit-kosovo",
    name: "RIT Kosovo (A.U.K.)",
    city: "Prishtina",
    type: "private",
    country: "Kosovo",

    description:
      "RIT Kosovo është institucion i arsimit të lartë që ofron diploma amerikane në bashkëpunim me Rochester Institute of Technology (RIT), me fokus në teknologji, shkenca shoqërore dhe zhvillim profesional.",

    academicUnits: [
      "School of Individualized Study (SOIS)",
      "Golisano College of Computing and Information Sciences (GCCIS)",
      "College of Engineering Technology (CET)"
    ],

    studyAreas: [
      "Economics and Statistics",
      "Energy Policy Studies",
      "Digital Arts and New Media Studies",
      "Management and Entrepreneurship",
      "Peace and Conflict Studies",
      "Public Policy and Governance",
      "Security Studies",
      "Web and Mobile Computing",
      "Networking and Communications",
      "Web Development"
    ],

    programmes: [
      {
        name: "Individualized Studies",
        level: "Bachelor of Science",
        duration: "4 years"
      },
      {
        name: "Computing and Information Technologies",
        level: "Bachelor of Science",
        duration: "4 years"
      },
      {
        name: "Electrical Engineering Technology",
        level: "Bachelor",
        duration: null
      },
      {
        name: "Professional Studies: Data Analytics",
        level: "Master of Science",
        duration: null
      },
      {
        name: "Applied Science",
        level: "Associate in Applied Science",
        duration: "2 years"
      }
    ],

    admission: {
      applicationTypes: [
        "Freshman Undergraduate",
        "Transfer Undergraduate",
        "Master's",
        "Readmission",
        "Visiting and Exchange"
      ],
      requirements:
        "Kriteret dhe dokumentet varen nga niveli dhe kategoria e aplikimit. Kandidatët duhet t'i kontrollojnë kërkesat aktuale te zyra e pranimit.",
      applicationSteps: [
        "Zgjedhja e nivelit të studimit",
        "Plotësimi i aplikimit",
        "Dorëzimi i dokumenteve të kërkuara",
        "Vlerësimi i aplikimit nga zyra e pranimit"
      ],
      applicationUrl: "https://www.rit.edu/kosovo/apply",
      admissionsUrl: "https://www.rit.edu/kosovo/admissions"
    },

    contact: {
      address: "Gërmia Campus, Dr. Shpëtim Robaj, 10000 Prishtina, Kosovo",
      phone: "+383 38 66 00 00",
      email: "info@auk.org",
      admissionsEmail: "admissions@auk.org",
      academicEmail: "academicaffairs@auk.org",
      website: "https://www.rit.edu/kosovo"
    },

    sourceUrls: {
      academics: "https://www.rit.edu/kosovo/academicsoverview",
      programmes: "https://www.rit.edu/kosovo/",
      admissions: "https://www.rit.edu/kosovo/admissions",
      contact: "https://www.rit.edu/kosovo/contact"
    },

    checkedOn: "2026-12-23"
  },

  {
    id: "universum",
    name: "Universum International College",
    city: "Lipjan",
    type: "private",
    country: "Kosovo",

    description:
      "Universum International College është institucion privat i arsimit të lartë në Kosovë. Ofron programe Bachelor, Bachelor Profesional, Master dhe mundësi të diplomave të dyfishta në bashkëpunim me Arizona State University.",

    academicAreas: [
      "Biznes dhe Menaxhment",
      "Shkenca Kompjuterike dhe Teknologji",
      "Shkenca Shëndetësore",
      "Juridik",
      "Gjuhë dhe Komunikim",
      "Dizajn dhe Arte",
      "Psikologji dhe Shkenca Shoqërore"
    ],

    programmes: [
      {
        name: "Biznes dhe Menaxhment",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Shkenca Kompjuterike",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Kozmetologji",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Siguri Kibernetike",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Higjienë Dentare",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Teknik Dentar",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Gazetari Digjitale",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Gjuhë Angleze me Specializim në Gjuhë Gjermane",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Dizajn Mode",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Nutricion dhe Fitnes",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Gjuhë Gjermane",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Dizajn Grafik",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Dizajn Enterieri",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Biomjekësi Laboratorike",
        level: "Bachelor",
        duration: "3 vite"
      },
      {
        name: "Juridik",
        level: "Bachelor",
        duration: "4 vite"
      },
      {
        name: "Inteligjenca Artificiale në Biznes",
        level: "Bachelor Profesional",
        duration: "3 vite"
      },
      {
        name: "Marketing Digjital",
        level: "Bachelor Profesional",
        duration: "3 vite"
      },
      {
        name: "Psikologji",
        level: "Bachelor",
        duration: "3 vite"
      }
    ],

    programmeLevels: [
      "Bachelor",
      "Bachelor Profesional",
      "Master",
      "Diplomë e dyfishtë"
    ],

    admission: {
      requirements: [
        "Diploma e shkollës së mesme",
        "Dëftesat dhe certifikata e maturës",
        "Certifikata e lindjes",
        "Letërnjoftimi valid",
        "Dëshmi e gjuhës angleze së paku B1 për programet në anglisht"
      ],
      entryExam:
        "Provimi pranues kërkohet vetëm për programet shëndetësore.",
      applicationSteps: [
        "Zgjedhja e programit të studimit",
        "Kontrollimi i kritereve dhe dokumenteve",
        "Plotësimi i formularit të aplikimit",
        "Konfirmimi i pranimit dhe pagesës"
      ],
      studyFormats: ["Në kampus", "Online"],
      intakes: ["Vjeshtë", "Pranverë"],
      applicationUrl: "https://www.universum-ks.org/en/admissions",
      firstYearRequirements:
        "https://www.universum-ks.org/en/apply/first-year",
      masterRequirements:
        "https://www.universum-ks.org/en/apply/master"
    },

    contact: {
      address: "Rr. Hasan Prishtina, Konjuh, Lipjan 14000, Kosovo",
      phone: "+383 44 144 062",
      email: "info@universum-ks.org",
      website: "https://www.universum-ks.org"
    },

    sourceUrls: {
      programmes: "https://www.universum-ks.org/sq/programs",
      admissions: "https://www.universum-ks.org/en/admissions",
      firstYear: "https://www.universum-ks.org/en/apply/first-year",
      contact: "https://www.universum-ks.org/en/contact"
    },

    checkedOn: "2026-12-23"
  }
];

/* Load after universities-data.js. Unknown values are null. */
(function () {
  const detailedList = typeof universitiesData !== "undefined" ? universitiesData : [];

  const p = (name, field, level, extra) => Object.assign({
    name, field, level, duration: null, language: null, tuitionPerYear: null,
    applyFrom: null, applyTo: null, accredited: false, sourceUrl: null, checkedOn: null
  }, extra);

  const fieldNames = {
    "Computing": ["Computing and Information Technologies", "Shkenca Kompjuterike", "Siguri Kibernetike", "Inteligjenca Artificiale në Biznes"],
    "Business": ["Biznes dhe Menaxhment", "Marketing Digjital", "Professional Studies: Data Analytics"],
    "Engineering": ["Electrical Engineering Technology"],
    "Health": ["Higjienë Dentare", "Teknik Dentar", "Nutricion dhe Fitnes", "Biomjekësi Laboratorike", "Kozmetologji"],
    "Arts and Design": ["Dizajn Mode", "Dizajn Grafik", "Dizajn Enterieri"],
    "Languages and Media": ["Gazetari Digjitale", "Gjuhë Angleze me Specializim në Gjuhë Gjermane", "Gjuhë Gjermane"],
    "Law": ["Juridik"],
    "Social Sciences": ["Psikologji"]
  };
  const fieldOf = name => Object.keys(fieldNames).find(f => fieldNames[f].includes(name)) || "Interdisciplinary";
  const levelOf = text => ["Bachelor", "Master", "Associate"].find(l => text.startsWith(l)) || text;

  function fromDetailed(id, extra) {
    const d = detailedList.find(u => u.id === id);
    if (!d) return null;
    return Object.assign({
      id: d.id, name: d.name, city: d.city, type: d.type, website: d.contact.website,
      sourceUrl: d.sourceUrls.programmes, checkedOn: d.checkedOn,
      programmes: d.programmes.map(x => p(x.name, fieldOf(x.name), levelOf(x.level), {
        duration: x.duration && x.duration.replace("vite", "years"),
        sourceUrl: d.sourceUrls.programmes, checkedOn: d.checkedOn
      }))
    }, extra);
  }

  /* University of Prishtina, FIEK (project plan research, 16 Dec) */
  const fiek = ["Power Systems", "Electronics, Automation and Robotics", "Computer and Software Engineering", "ICT"];
  const fiekField = name => /Computer|ICT/.test(name) ? "Computing" : "Engineering";
  const checked = { accredited: true, checkedOn: "2026-12-16" };
  const upProgrammes = [
    ...fiek.map(n => p(n, fiekField(n), "Bachelor",
      Object.assign({ applyFrom: "2026-06-29", applyTo: "2026-07-06" }, checked))),
    ...fiek.map(n => p(n, fiekField(n), "Master", checked)),
    p("Electrical and Computer Engineering", "Engineering", "PhD", checked)
  ];

  const ferizaj = [
    ["Interior Architecture and Furniture Design", "Architecture"],
    ["Graphic Design and Multimedia", "Arts and Design"],
    ["Hotel and Tourism Management", "Business"],
    ["Industrial Engineering with Informatics", "Engineering"],
    ["Applied Informatics", "Computing"],
    ["Business Management and Entrepreneurship", "Business"]
  ].map(([name, field]) => p(name, field, "Bachelor",
    { applyFrom: "2026-06-29", applyTo: "2026-07-09", checkedOn: "2026-12-16" }));

  const rit = fromDetailed("rit-kosovo", {
    featured: true,
    image: "images/rit-kosovo-campus.jpg",
    imageAlt: "RIT Kosovo campus in Prishtina",
    description: "US-style education in Prishtina, in cooperation with Rochester Institute of Technology."
  });
  /* Regular 2026/27 rate from the project plan, excluding €340 fees */
  if (rit) rit.programmes.filter(x => x.level === "Bachelor").forEach(x => { x.tuitionPerYear = 6600; });

  window.KU = {
    universities: [
      {
        id: "uni-pr", name: "University of Prishtina \"Hasan Prishtina\"", city: "Prishtina", type: "public",
        featured: true, image: "images/university-of-prishtina.jpg",
        imageAlt: "Main building of the University of Prishtina",
        description: "Public university. Listed programmes cover FIEK only.",
        programmes: upProgrammes, website: "https://www.uni-pr.edu", sourceUrl: null, checkedOn: "2026-12-16"
      },
      {
        id: "ubt", name: "UBT Higher Education Institution", city: "Prishtina", type: "private",
        featured: true, image: "images/ubt-campus.jpg", imageAlt: "UBT campus in Prishtina",
        description: "A private institution focused on technology and business.",
        programmes: [
          p("Computer Science and Engineering", "Computing", "Bachelor"),
          p("Software Engineering", "Computing", "Master"),
          p("Architecture", "Architecture", "Bachelor")
        ],
        website: "https://www.ubt-uni.net", sourceUrl: "https://www.ubt-uni.net", checkedOn: null
      },
      rit,
      fromDetailed("universum", { description: "Private college in Lipjan offering Bachelor and Master study.",
        image: "images/universum-campus.jpg"
      }),
      {
        id: "aab", name: "AAB College", city: "Fushë Kosovë", type: "private", image: "images/Kolegji AAB.jpg",
        programmes: [p("Economics", "Business", "Bachelor"), p("Law", "Law", "Bachelor")],
        website: "https://aab-edu.net", sourceUrl: "https://aab-edu.net", checkedOn: null
      },
      {
        id: "uni-prizren", name: "University \"Ukshin Hoti\" Prizren", city: "Prizren", type: "public", image: "images/University Ukshin Hoti Prizren.jpg",
        programmes: [], website: "https://uni-prizren.com", sourceUrl: "https://uni-prizren.com", checkedOn: null
      },
      {
        id: "uas-ferizaj", name: "University of Applied Sciences in Ferizaj", city: "Ferizaj", type: "public", image: "images/University of Applied Sciences in Ferizaj.jpg",
        programmes: ferizaj, website: null, sourceUrl: null, checkedOn: "2026-12-16"
      }
    ].filter(Boolean)
  };
})();
export default window.KU;
