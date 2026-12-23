// Cenovnik za okvirnu cenu na sajtu. Dok je "cene" prazno, cena se NE prikazuje.
//
// Oblik jednog reda: [od koliko komada, cena po komadu]
//
//   "Majica": {
//     "Sitoštampa":  [[od, cena], [od, cena]],
//     "DTF štampa":  [[od, cena]],
//     "Flex folija": [[od, cena]]
//   }
//
// Nazivi proizvoda: "Majica", "Duks sa kapuljačom", "Dres", "Radno odelo", "Kačket".
// Nazivi tehnika:   "Sitoštampa", "DTF štampa", "Flex folija".
// Ako za neku tehniku nema cene, za nju se ništa ne prikazuje.
window.CENOVNIK = {
  valuta: "RSD",
  napomena: "",   // npr. da li cena uključuje majicu
  cene: {}
};
