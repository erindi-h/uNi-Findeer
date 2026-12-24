/* SAMPLE DATA for the Home page only. The lead's js/data.js replaces this file.
   Rules: unpublished value = null, never guess. sourceUrl + checkedOn must be
   filled after checking the official site and the KAA 2026/27 list. */
const KU = {
  universities: [
    {
      id: "uni-pr",
      name: "University of Prishtina \"Hasan Prishtina\"",
      city: "Prishtina",
      type: "public",
      image: "images/university-of-prishtina.jpg",
      imageAlt: "Main building of the University of Prishtina",
      description: "Kosovo's largest public university, with faculties in engineering, sciences, law and more.",
      featured: true,
      programmes: [
        { name: "Computer Science and Engineering", field: "Computing", level: "Bachelor" },
        { name: "Law", field: "Law", level: "Bachelor" },
        { name: "Architecture", field: "Architecture", level: "Master" }
      ],
      sourceUrl: "https://www.uni-pr.edu",
      checkedOn: null
    },
    {
      id: "ubt",
      name: "UBT Higher Education Institution",
      city: "Prishtina",
      type: "private",
      image: "images/ubt-campus.jpg",
      imageAlt: "UBT campus in Prishtina",
      description: "A private institution in Prishtina focused on technology and business.",
      featured: true,
      programmes: [
        { name: "Computer Science and Engineering", field: "Computing", level: "Bachelor" },
        { name: "Software Engineering", field: "Computing", level: "Master" },
        { name: "Architecture", field: "Architecture", level: "Bachelor" }
      ],
      sourceUrl: "https://www.ubt-uni.net",
      checkedOn: null
    },
    {
      id: "rit-kosovo",
      name: "RIT Kosovo",
      city: "Prishtina",
      type: "private",
      image: "images/rit-kosovo-campus.jpg",
      imageAlt: "RIT Kosovo campus in Prishtina",
      description: "US-style education with a 4-year Bachelor structure, taught in English.",
      featured: true,
      programmes: [
        { name: "Computer Science", field: "Computing", level: "Bachelor" }
      ],
      sourceUrl: "https://www.rit.edu/kosovo",
      checkedOn: null
    },
    {
      id: "aab",
      name: "AAB College",
      city: "Prishtina",
      type: "private",
      image: null,
      imageAlt: null,
      description: null,
      featured: false,
      programmes: [
        { name: "Economics", field: "Business", level: "Bachelor" },
        { name: "Law", field: "Law", level: "Bachelor" }
      ],
      sourceUrl: "https://aab-edu.net",
      checkedOn: null
    },
    {
      id: "uni-prizren",
      name: "University \"Ukshin Hoti\" Prizren",
      city: "Prizren",
      type: "public",
      image: null,
      imageAlt: null,
      description: null,
      featured: false,
      programmes: [], /* not yet confirmed on the KAA list */
      sourceUrl: "https://uni-prizren.com",
      checkedOn: null
    }
  ]
};

