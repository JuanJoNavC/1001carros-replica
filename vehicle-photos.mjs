// Cada par documenta dos ángulos del mismo ejemplar fotografiado. Son fotos
// referenciales del modelo: el catálogo de demostración no aporta fotos de la unidad anunciada.
const commons = (file, hash, angle, author, license) => {
  const name = file.replaceAll(" ", "_");
  const encoded = encodeURIComponent(name);
  return {
    src: `https://upload.wikimedia.org/wikipedia/commons/thumb/${hash[0]}/${hash}/${encoded}/960px-${encoded}`,
    source: `https://commons.wikimedia.org/wiki/File:${encoded}`,
    angle,
    author,
    license
  };
};

export const referencePhotos = {
  "DEMO-K3-2024": [
    commons("2024 Kia K3 Cross GT Line (Colombia) front view.png", "b4", "Frente", "Autosdeprimera", "CC BY 3.0"),
    commons("2024 Kia K3 Cross GT Line (Colombia) rear view.png", "89", "Parte trasera", "Autosdeprimera", "CC BY 3.0")
  ],
  "DEMO-EX5-2026": [
    commons("2025 Geely EX5 Inspire front.jpg", "19", "Frente", "LuvsMG481", "CC BY-SA 4.0"),
    commons("2025 Geely EX5 Inspire rear.jpg", "ae", "Parte trasera", "LuvsMG481", "CC BY-SA 4.0")
  ],
  "DEMO-CARNIVAL-2022": [
    commons("2022 Kia Carnival LXS, Front Left, 05-24-2021.jpg", "44", "Frente izquierdo", "SsmIntrigue", "CC BY-SA 4.0"),
    commons("2022 Kia Carnival LXS, Rear Right, 05-24-2021.jpg", "65", "Parte trasera derecha", "SsmIntrigue", "CC BY-SA 4.0")
  ],
  "U-31001": [
    commons("2024 Toyota Corolla Cross LE AWD in Wind Chill Pearl, front left.jpg", "0f", "Frente izquierdo", "Mr.choppers", "CC BY-SA 3.0"),
    commons("2024 Toyota Corolla Cross LE AWD in Wind Chill Pearl, rear left.jpg", "63", "Parte trasera izquierda", "Mr.choppers", "CC BY-SA 3.0")
  ],
  "U-31002": [
    commons("2022 Toyota HiLux 2.4 V front.jpg", "b3", "Frente", "LuvsMG481", "CC BY-SA 4.0"),
    commons("2022 Toyota HiLux 2.4 V rear.jpg", "01", "Parte trasera", "LuvsMG481", "CC BY-SA 4.0")
  ],
  "U-31004": [
    commons("2020 Mazda3 Premium, front 11.30.21.jpg", "88", "Frente", "Kevauto", "CC BY-SA 4.0"),
    commons("2020 Mazda3 Premium, rear 11.30.21.jpg", "65", "Parte trasera", "Kevauto", "CC BY-SA 4.0")
  ],
  "U-31005": [
    commons("2024 Suzuki Swift Hybrid MX in Premium Silver, front right.jpg", "f9", "Frente derecho", "Mr.choppers", "CC BY-SA 3.0"),
    commons("2024 Suzuki Swift Hybrid MX in Premium Silver, rear right.jpg", "2f", "Parte trasera derecha", "Mr.choppers", "CC BY-SA 3.0")
  ],
  "U-31006": [
    commons("2020 Mazda CX-30 2.0SP.jpg", "44", "Frente", "Chanokchon", "CC BY-SA 4.0"),
    commons("2020 Mazda CX-30 2.0SP (Rear).jpg", "a2", "Parte trasera", "Chanokchon", "CC BY-SA 4.0"),
    commons("2020 Mazda CX-30 2.0SP (Cockpit).jpg", "7f", "Interior", "Chanokchon", "CC BY-SA 4.0")
  ],
  "U-31012": [
    commons("2019 Hyundai Tucson Front-Side.jpg", "04", "Frente lateral", "Ki hoon", "CC BY-SA 4.0"),
    commons("2019 Hyundai Tucson Rear-Side.jpg", "81", "Parte trasera lateral", "Ki hoon", "CC BY-SA 4.0")
  ],
  "ML-10021": [
    commons("2018 Mazda CX-3 Sport Nav+ 4X4 2.0 Front.jpg", "9c", "Frente", "Vauxford", "CC BY-SA 4.0"),
    commons("2018 Mazda CX-3 Sport Nav+ 4X4 2.0 Rear.jpg", "a4", "Parte trasera", "Vauxford", "CC BY-SA 4.0")
  ],
  "ML-10022": [
    commons("2023 Kia Sportage (NQ5) in White, front left.jpg", "97", "Frente izquierdo", "Benespit", "CC BY-SA 4.0"),
    commons("2023 Kia Sportage (NQ5) in White, rear right.jpg", "db", "Parte trasera derecha", "Benespit", "CC BY-SA 4.0")
  ],
  "ML-10020": [
    commons("2019 Kia Soluto EX - Front.jpg", "1e", "Frente", "Areaseven", "CC BY-SA 4.0"),
    commons("2019 Kia Soluto EX - Rear.jpg", "e4", "Parte trasera", "Areaseven", "CC BY-SA 4.0")
  ],
  "ML-10018": [
    commons("2019 Kia Sportage 2 CRDi ISG S-A 1.6 Front.jpg", "1f", "Frente", "Vauxford", "CC BY-SA 4.0"),
    commons("2019 Kia Sportage 2 CRDi ISG S-A 1.6 Rear.jpg", "50", "Parte trasera", "Vauxford", "CC BY-SA 4.0")
  ],
  "ML-10035": [
    commons("2008-2010 Toyota Fortuner, first generation, front view.jpg", "ae", "Frente", "EurovisionNim", "CC BY-SA 4.0"),
    commons("2008-2010 Toyota Fortuner, first generation, rear view.jpg", "8c", "Parte trasera", "EurovisionNim", "CC BY-SA 4.0")
  ],
  "ML-10014": [
    commons("2015 Ford Explorer XLT 4WD in Oxford White, front right.jpg", "b6", "Frente derecho", "Mr.choppers", "CC BY-SA 3.0"),
    commons("2015 Ford Explorer XLT 4WD in Oxford White, rear right.jpg", "7d", "Parte trasera derecha", "Mr.choppers", "CC BY-SA 3.0")
  ],
  "U-31009": [
    commons("2021 Chevrolet Onix Sedan 1.0 Premier Turbo (Colombia) front view.png", "b2", "Frente", "Autosdeprimera", "CC BY 3.0"),
    commons("2021 Chevrolet Onix Sedan 1.0 Premier Turbo (Colombia) rear view.png", "6a", "Parte trasera", "Autosdeprimera", "CC BY 3.0")
  ]
};

export function photosForVehicle(car) {
  return Array.isArray(car.gallery) && car.gallery.length ? car.gallery : referencePhotos[car.code] ?? (car.image ? [{ src: car.image, angle: "Foto disponible" }] : []);
}
