// src/data/services.ts
// Vidéos Vimeo en mode background — autoplay, loop, muted, sans aucun contrôle visible
// Le paramètre background=1 de Vimeo masque tout : boutons, titre, avatar, barre de progression

export const services = [
  {
    id: "live-multicam",
    numero: "01",
    titre: "Diffusion en direct & Multi-caméra",
    description:
      "Un match, un concert, une conférence : je filme avec plusieurs caméras, jusqu'à huit, et je choisis les plans en direct depuis la régie. Vos spectateurs suivent sur YouTube, Twitch, Facebook, Instagram, TikTok, Zoom ou Teams. Avant le jour J, on voit ensemble le lieu, les horaires et la connexion internet, parce que c'est souvent là que tout se joue. Le replay est livré sous 48 heures. J'ai par exemple filmé FC Châtel – RC Riorges, diffusé en direct sur YouTube.",
    tags: ["Concerts", "Festivals", "Corporate", "Institutionnel", "Replay"],
    vimeo_id: "1188799456",
    vimeo_embed: "https://player.vimeo.com/video/1188799456?background=1&autoplay=1&loop=1&muted=1&playlist=1188799456&dnt=1",
  },
  {
    id: "reseaux-sociaux",
    numero: "02",
    titre: "Réseaux sociaux",
    description:
      "Des vidéos verticales, faites pour être regardées sur un téléphone. Je tourne pour des commerces, des artistes et des événements autour de Clermont-Ferrand, Riom et Châtel-Guyon. Pour Riom Forme, c'était une pub courte qui montre la salle en quelques secondes. Pour Les Halléatoires, un aftermovie à partager après la soirée. On part de ce que vous voulez montrer, je m'occupe du tournage et du montage.",
    tags: ["Instagram", "TikTok", "Facebook", "Vertical", "Short"],
    vimeo_id: "1188799527",
    vimeo_embed: "https://player.vimeo.com/video/1188799527?background=1&autoplay=1&loop=1&muted=1&playlist=1188799527&dnt=1",
  },
  {
    id: "drone",
    numero: "03",
    titre: "Drone",
    description:
      "Je suis télépilote diplômé DGAC (A1, A2, A3, CATS, STS-01 et STS-02). Je vole à Clermont-Ferrand, dans le Puy-de-Dôme et dans toute l'Auvergne. Avant chaque vol, je vérifie si le lieu est autorisé et je fais les déclarations nécessaires : vous n'avez rien à gérer. Le drone sert à montrer un site, un bâtiment ou l'ampleur d'un événement. Il peut faire l'objet d'un tournage à part ou compléter un film. Si la météo ou la réglementation bloque, je vous le dis avant.",
    tags: ["DGAC", "A1/A2/A3", "STS-01", "STS-02", "Aérien"],
    vimeo_id: "1188799370",
    vimeo_embed: "https://player.vimeo.com/video/1188799370?background=1&autoplay=1&loop=1&muted=1&playlist=1188799370&dnt=1",
  },
  {
    id: "corporate",
    numero: "04",
    titre: "Film corporate",
    description:
      "Présenter une entreprise, fêter un anniversaire, donner la parole à une équipe ou à des clients. On commence par discuter : à qui s'adresse le film, et où sera-t-il vu ? Ensuite je tourne, je monte et j'étalonne. Un même tournage peut donner plusieurs vidéos : un film horizontal pour votre site ou un écran d'événement, et des versions verticales plus courtes pour les réseaux. La musique est libre de droits et comprise dans le prix, et vous utilisez les vidéos pour votre communication sans limite de durée. Vous recevez un premier montage, puis deux séries de retouches sont comprises.",
    tags: ["Corporate", "Institutionnel", "Cinématographique", "Montage"],
    vimeo_id: "1188799371",
    vimeo_embed: "https://player.vimeo.com/video/1188799371?background=1&autoplay=1&loop=1&muted=1&playlist=1188799371&dnt=1",
  },
  {
    id: "clips",
    numero: "05",
    titre: "Clips",
    description:
      "On écoute le morceau, on parle de ce que vous avez en tête, et on cherche une idée qui tient avec votre budget. Je m'occupe de l'image, de la lumière et du montage. Selon le projet, on peut ajouter des plans au drone. Le même tournage sert aussi à sortir des extraits verticaux, pour annoncer le morceau sur Instagram et TikTok avant la version complète sur YouTube. Vous recevez un premier montage entre 3 jours et 2 semaines après le tournage, puis deux séries de retouches sont comprises. Vous débutez ou vous préparez une sortie : envoyez-moi le titre, on en discute.",
    tags: ["Clip", "Musique", "Direction artistique", "Lumière"],
    vimeo_id: "1188799372",
    vimeo_embed: "https://player.vimeo.com/video/1188799372?background=1&autoplay=1&loop=1&muted=1&playlist=1188799372&dnt=1",
  },
]

// Vidéo hero page d'accueil
export const heroVideo = {
  vimeo_id: "1188800457",
  // Passage en voiture qui clignote noir et blanc (de 2,3 à 3,6 s) : sauté
  saut: "2.05,3.68",
  vimeo_embed: "https://player.vimeo.com/video/1188800457?background=1&autoplay=1&loop=1&muted=1&playlist=1188800457&dnt=1",
}

export type Service = typeof services[0]
