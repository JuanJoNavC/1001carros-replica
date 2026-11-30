import assert from "node:assert/strict";
import test from "node:test";
import { modelForVehicle } from "./real-vehicle-viewer.mjs";

test("usa el modelo 3D registrado en la ficha", () => {
  const car={brand:"Kia",model:"K3 Hatchback",sketchfab_uid:"39a5751740be463fa699493a80ce9530",sketchfab_label:"Kia K3 Hatchback 2024",sketchfab_year:2024};
  assert.deepEqual(modelForVehicle(car),{
    uid:car.sketchfab_uid,label:car.sketchfab_label,year:2024,
    source:"https://sketchfab.com/models/39a5751740be463fa699493a80ce9530"
  });
});

test("no asigna un 3D a fichas sin identificador válido", () => {
  assert.equal(modelForVehicle({brand:"Kia",model:"Soluto LX"}),null);
  assert.equal(modelForVehicle({sketchfab_uid:"no-es-un-identificador"}),null);
});
