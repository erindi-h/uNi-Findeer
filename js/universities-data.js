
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
