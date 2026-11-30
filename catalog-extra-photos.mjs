import { createHash } from "node:crypto";

// Tres fotos de Commons del modelo por ficha adicional. Son referencias del
// modelo y no fotografías de la unidad anunciada.
const files = {
  "N-11003": ["Changan CS55 Plus II 001.jpg", "Changan CS55 Plus II 002.jpg"],
  "N-11007": ["Changan Alsvin II 001.jpg", "Changan Alsvin II 002.jpg"],
  "U-31008": ["2018 Peugeot 3008 in Nera Black, front right, 06-05-2025.jpg", "2018 Peugeot 3008 in Nera Black, rear right, 06-05-2025.jpg"],
  "U-31010": ["Nissan Qashqai Glory 001.jpg", "Nissan Qashqai Glory 002.jpg"],
  "N-11011": ["2023 Chevrolet Montana Premier (Brazil) front view 01.jpg", "2023 Chevrolet Montana Premier (Brazil) rear view.jpg"],
  "ML-10001": ["2020-21 Chevrolet Captiva Mk2 1.5 Premier red auto front view in Brunei.jpg", "2020-21 Chevrolet Captiva Mk2 1.5 Premier red rear view in Brunei.jpg"],
  "ML-10002": ["Kia Sportage (NQ5) in White, front left.jpg", "Kia Sportage (NQ5) in White, rear left.jpg"],
  "ML-10003": ["2019 DFSK Glory 560 L-Type 1.5 (20191020) 01.jpg", "2019 DFSK Glory 560 L-Type 1.5 (20191020) 02.jpg"],
  "ML-10004": ["Chevrolet Sail 3 Sanming 01 2022-08-03.jpg", "Chevrolet Sail 3 Sanming 02 2022-08-03.jpg"],
  "ML-10005": ["Chevy Joy (53419657061).jpg", "Chevy Joy (53419977239).jpg"],
  "ML-10006": ["Daewoo Matiz MS M100 Cobalt Blue (1).jpg", "Daewoo Matiz MS M100 Cobalt Blue (10).jpg"],
  "ML-10007": ["2022 Renault Duster Intens 4x4 1.3 Turbo (Colombia) front view 01.png", "2022 Renault Duster Intens 4x4 1.3 Turbo (Colombia) rear view.png"],
  "ML-10008": ["2017 Chevrolet Trailblazer 4x4 LTZ Z71 (1).jpg", "2017 Chevrolet Trailblazer 4x4 LTZ Z71 (2).jpg"],
  "ML-10009": ["Chevy Joy (53420090450).jpg", "Chevy Joy (53424115825).jpg"],
  "ML-10010": ["Chevrolet Aveo 20090307 front.jpg", "Chevrolet Aveo 20090307 rear.jpg"],
  "ML-10011": ["2018 Kia Niro EX Touring eco-hybrid 1.6L GDi front 5.23.18.jpg", "2018 Kia Niro EX Touring eco-hybrid 1.6L GDi rear 5.23.18.jpg"],
  "ML-10012": ["Skoda Octavia II front 20100923.jpg", "Skoda Octavia II rear 20100923.jpg"],
  "ML-10013": ["2010 Suzuki Grand Vitara Limited 1 -- 05-12-2010.jpg", "2010 Suzuki Grand Vitara Limited 2 -- 05-12-2010.jpg"],
  "ML-10015": ["2010 Suzuki Grand Vitara Limited 2 -- 05-12-2010.jpg", "2010 Suzuki Grand Vitara Limited 3 -- 05-12-2010.jpg"],
  "ML-10016": ["Hyundai Accent (second generation, first facelift) (front), Serdang.jpg", "Hyundai Accent (second generation, first facelift) (rear), Serdang.jpg"],
  "ML-10017": ["'12 Suzuki Grand Vitara -- Front (MIAS '12).JPG", "'12 Suzuki Grand Vitara -- Rear (MIAS '12).JPG"],
  "ML-10019": ["2020 GAC GS3 200T - Front.jpg", "2020 GAC GS3 200T - Rear.jpg"],
  "ML-10024": ["2009 Kia Rio LX sedan in Sunset Orange, front left, 02-23-2022.jpg", "2009 Kia Rio LX sedan in Sunset Orange, rear left, 02-23-2022.jpg"],
  "ML-10025": ["'12 Suzuki Grand Vitara -- Front (MIAS '12).JPG", "'12 Suzuki Grand Vitara -- Rear (MIAS '12).JPG"],
  "ML-10026": ["Isuzu D-Max II - Mondial de l'Automobile de Paris 2014 - 014.jpg", "Isuzu D-Max II - Mondial de l'Automobile de Paris 2014 - 016.jpg"],
  "ML-10027": ["SAIC-GM-Wuling Sunshine 6371 front 8.12.18.jpg", "SAIC-GM-Wuling Sunshine 6371 rear 8.12.18.jpg"],
  "ML-10028": ["2019 Peugeot 208 GT Line PureTech Automatic 1.2 Front.jpg", "2019 Peugeot 208 GT Line PureTech Automatic 1.2 Rear.jpg"],
  "ML-10029": ["Chevy Joy (53419657061).jpg", "Chevy Joy (53420090450).jpg"],
  "ML-10030": ["2012 Chevrolet Sail sedan front 8.2.18.jpg", "2012 Chevrolet Sail sedan rear 8.2.18.jpg"],
  "ML-10031": ["Opel Corsa front 20071112.jpg", "Opel Corsa rear 20071112.jpg"],
  "ML-10032": ["'16-'18 Chevrolet Spark Activ -- Front.jpg", "'16-'18 Chevrolet Spark Activ -- Rear.jpg"],
  "ML-10033": ["Toyota Hilux Double Cab 3.0 D-4D front.jpg", "Toyota Hilux Double Cab 3.0 D-4D rear.jpg"],
  "ML-10034": ["Moscow Toyota Stout 2013-08 1377432116.JPG", "Moscow Toyota Stout 2013-08 1377432122.JPG"],
  "ML-10036": ["Toyota Yaris 1.5 i 2023 (54072957705).jpg", "Toyota Yaris 1.5 i 2023 (rear).jpg"],
  "DEMO-K3-SEDAN-2024": ["2024 Kia K3 Sedan GT Line (Colombia) front view.jpg", "2024 Kia K3 Sedan GT Line (Colombia) rear view.jpg", "2024 Kia K3 Sedan GT Line (Colombia) interior.png"]
};

const thirdFile = {
  "N-11003": "Changan CS55 Plus II 003.jpg",
  "N-11007": "Changan Alsvin II 003.jpg",
  "U-31008": "2021 Peugeot 3008 facelift Interior.jpg",
  "U-31010": "Nissan Qashqai Glory 003.jpg",
  "N-11011": "2023 Chevrolet Montana Premier (Brazil) front view 02.jpg",
  "ML-10001": "2020-21 Chevrolet Captiva Mk2 1.5 Premier red interior view in Brunei.jpg",
  "ML-10002": "Kia Sportage (NQ5) 1X7A0328.jpg",
  "ML-10003": "Mobil DFSK Glory.jpg",
  "ML-10004": "CHEVROLET SAIL SEDAN THIRD GENERATION China (3).jpg",
  "ML-10005": "Chevy Joy (53420090450).jpg",
  "ML-10006": "Daewoo Matiz MS M100 Cobalt Blue (11).jpg",
  "ML-10007": "2022 Renault Duster Intens 4x4 1.3 Turbo (Colombia) interior.png",
  "ML-10008": "2017 Chevrolet Trailblazer 4x4 LTZ Z71 (3).jpg",
  "ML-10009": "Chevy Joy (53419977239).jpg",
  "ML-10010": "Chevrolet Aveo MY08 Front-view.JPG",
  "ML-10011": "2018 Kia Niro EX Touring eco-hybrid 1.6L GDi front (2) 5.23.18.jpg",
  "ML-10012": "Skoda Octavia II front Prague Airport.JPG",
  "ML-10013": "2010 Suzuki Grand Vitara Limited 3 -- 05-12-2010.jpg",
  "ML-10015": "2010 Suzuki Grand Vitara Limited 1 -- 05-12-2010.jpg",
  "ML-10016": "Hyundai Accent 1.5 GL Prime 2002 (10282393956).jpg",
  "ML-10017": "2010 Suzuki Grand Vitara Limited 1 -- 05-12-2010.jpg",
  "ML-10019": "2020 GAC GS3 200T - Side.jpg",
  "ML-10024": "2009 Kia Rio Front.jpg",
  "ML-10025": "2010 Suzuki Grand Vitara Limited 1 -- 05-12-2010.jpg",
  "ML-10026": "Isuzu D-Max II - Mondial de l'Automobile de Paris 2014 - 017.jpg",
  "ML-10027": "Wuling 6371 side.JPG",
  "ML-10028": "2019 Peugeot 208 GT Line PureTech Automatic 1.2 Interior.jpg",
  "ML-10029": "Chevy Joy (53419977239).jpg",
  "ML-10030": "Chevrolet Sail 1.4 2014 (12295081123).jpg",
  "ML-10031": "Opel Corsa rear 20071112a.jpg",
  "ML-10032": "2021 Chevrolet Spark GT Activ (Chile) front view.jpg",
  "ML-10033": "Toyota Hilux KUN15 2.5 J Super White II 01.jpg",
  "ML-10034": "Moscow Toyota Stout 2013-08 1377432129.JPG",
  "ML-10036": "Toyota Yaris 1.5 E 2023.jpg",
  "U-31009": "2022 Chevrolet Onix Plus 1.0 Premier (side).jpg",
  "ML-10014": "2016 Ford Explorer XLT 4WD.jpg",
  "ML-10020": "Kia Soluto 1.4 LX 2024 (3).jpg",
  "ML-10021": "2019 Mazda CX-3 2.0 SkyActiv-G (6).jpg",
  "ML-10022": "Kia Sportage (NQ5) in White, rear left.jpg",
  "ML-10035": "2008-2010 Toyota Fortuner.jpg"
};

function commons(file, angle) {
  const name=file.replaceAll(" ","_");
  const encoded=encodeURIComponent(name);
  const hash=createHash("md5").update(name).digest("hex").slice(0,2);
  return {
    src:`https://upload.wikimedia.org/wikipedia/commons/thumb/${hash[0]}/${hash}/${encoded}/960px-${encoded}`,
    source:`https://commons.wikimedia.org/wiki/File:${encoded}`,
    angle
  };
}

export function extraPhotosForVehicle(row, existingPhotos=[]) {
  const code=row[0];
  const found=(files[code]||[]).map((file,index)=>commons(file,`Vista ${index+1}`));
  if(thirdFile[code])found.push(commons(thirdFile[code],"Otra vista"));
  const gallery=[...existingPhotos,...found];
  return gallery;
}
