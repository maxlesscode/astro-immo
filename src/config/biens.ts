export type Bien = {
  id: string;
  titre: string;
  quartier: string;
  ville: string;
  type: "Appartement" | "Maison";
  operation: "Achat" | "Location";
  prix: number;
  surface: number;
  pieces: number;
  image: string;
  description: string;
  lat: number;
  lng: number;
};
export const biens: Bien[] = [
  {
    id: "RQ-101",
    titre: "Un T2 lumineux à la Madeleine",
    quartier: "Sacrés-Cœurs",
    ville: "Rennes",
    type: "Appartement",
    operation: "Achat",
    prix: 159000,
    surface: 43,
    pieces: 2,
    image: "appartement",
    description:
      "Un séjour bien exposé et un plan simple, dans un quartier où l’on fait facilement les courses à pied.",
    lat: 48.0987,
    lng: -1.6808,
  },
  {
    id: "RQ-102",
    titre: "Une maison avec jardin à Chantepie",
    quartier: "Chantepie",
    ville: "Chantepie",
    type: "Maison",
    operation: "Achat",
    prix: 269000,
    surface: 84,
    pieces: 4,
    image: "maison",
    description:
      "Trois chambres et un petit jardin facile à entretenir. De la place pour grandir, sans chercher des mètres carrés de plus.",
    lat: 48.0877,
    lng: -1.6148,
  },
  {
    id: "RQ-103",
    titre: "Un deux-pièces sous les toits",
    quartier: "Villejean",
    ville: "Rennes",
    type: "Appartement",
    operation: "Location",
    prix: 620,
    surface: 36,
    pieces: 2,
    image: "mansarde",
    description:
      "Un appartement compact et calme, avec une chambre séparée et un accès pratique au métro.",
    lat: 48.1211,
    lng: -1.7116,
  },
];
export const prixBien = (bien: Bien) =>
  new Intl.NumberFormat("fr-FR").format(bien.prix) +
  " €" +
  (bien.operation === "Location" ? " / mois" : "");
