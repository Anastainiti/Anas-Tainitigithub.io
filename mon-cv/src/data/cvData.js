export const cvData = {
  header: {
    nom: "TAINITI ANAS",
    titre: "Étudiant S4 Informatique",
    email: "a.tainiti9905@uca.ac.ma",
    linkedin: "https://www.linkedin.com/in/anas-tainiti-8a4926329",
    github: "https://github.com/Anastainiti",
    photo: "/photo.png" 
  },
  apropos: "Étudiant passionné en S4 Informatique à la faculté des science semlalia . J'ai développé de solides compétences en C++ et en développement Web. Mon objectif est de concevoir des solutions innovantes tout en approfondissant mes connaissances en React et jQuery.",
  
  skills: [
    { name: "C++ / SFML", level: "85%" },
    { name: "HTML5 / CSS3", level: "90%" },
    { name: "JavaScript", level: "75%" },
    { name: "ReactJS", level: "60%" },
    { name: "jQuery", level: "70%" }
  ],

  // هاد السيكشن هي اللي كانت ناقصاك وهي اللي مسببة الصفحة البيضاء
  formation: [
    {
      id: 1,
      diplome: "Licence en Informatique (S4)",
      etablissement: "Faculté des Sciences Semlalia, Marrakech",
      annee: "2024 - Présent",
      details: "Spécialisation en développement web et algorithmique."
    },
    {
      id: 2,
      diplome: "Baccalauréat Sciences Mathématiques",
      etablissement: "Votre Lycée",
      annee: "2022",
      details: "Mention Très Bien."
    }
  ],

  projets: [
    {
      id: 1,
      titre: "Tariq Lma3rifa - Jeu 2D",
      description: "Développement d'un jeu vidéo éducatif en 2D utilisant la programmation orientée objet.",
      technologies: ["C++", "SFML"],
    },
    {
      id: 2,
      titre: "Plateforme E-commerce",
      description: "Création d'un site web de vente en ligne avec un panier interactif.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
    }
  ]
};