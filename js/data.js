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