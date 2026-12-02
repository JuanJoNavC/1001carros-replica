import test from "node:test";
import assert from "node:assert/strict";
import { newDb } from "pg-mem";
import { createStore, databaseUrl, hashPassword, verifyPassword } from "./db.mjs";

function memoryStore(){const database=newDb();const adapter=database.adapters.createPg(),pool=new adapter.Pool();return createStore(pool);}

test("acepta la variable POSTGRES_URL que provee la integración de Neon en Vercel",()=>{
  const originalDatabaseUrl=process.env.DATABASE_URL,originalPostgresUrl=process.env.POSTGRES_URL;
  delete process.env.DATABASE_URL;
  process.env.POSTGRES_URL="postgresql://<REDACTED>@neon.example/neondb?sslmode=require";
  assert.equal(databaseUrl(),process.env.POSTGRES_URL);
  if(originalDatabaseUrl===undefined)delete process.env.DATABASE_URL;else process.env.DATABASE_URL=originalDatabaseUrl;
  if(originalPostgresUrl===undefined)delete process.env.POSTGRES_URL;else process.env.POSTGRES_URL=originalPostgresUrl;
});

test("crea y siembra el catálogo PostgreSQL",async()=>{
  const store=memoryStore();
  await store.initialize();
  assert.deepEqual(await store.counts(),{vehicles:62,agencies:7,brands:16,leads:0});
  const stats=await store.stats();
  assert.equal(stats.vehicles,62);
  assert.ok(stats.cities>=4);
  const brands=await store.listBrands("seminuevos");
  assert.equal(brands.length,14);
  assert.deepEqual((await store.listBrands("nuevos")).map(brand=>brand.slug),["changan","chevrolet","geely"]);
  assert.match(brands.find(brand=>brand.slug==="toyota").logoSvg,/^<svg/);
  await store.close();
});

test("almacena prospectos, sesiones y favoritos",async()=>{
  const store=memoryStore(),hash=hashPassword("secreto123");
  assert.equal(verifyPassword("secreto123",hash),true);
  assert.equal(verifyPassword("incorrecta",hash),false);
  await store.createLead({kind:"sell",phone:"0999999999",plate:"ABC-1234"});
  const user=await store.registerUser({name:"Prueba",email:"prueba@example.com",passwordHash:hash});
  await store.createSession(user.id,"token-prueba");
  assert.equal((await store.sessionUser("token-prueba")).email,"prueba@example.com");
  await store.saveFavorite(user.id,1);
  assert.equal((await store.listFavorites(user.id)).length,1);
  assert.equal((await store.counts()).leads,1);
  await store.close();
});

test("cada vehículo sembrado conoce la agencia donde se encuentra",async()=>{
  const store=memoryStore();
  await store.initialize();
  const agencies=await store.listAgencies(),names=agencies.map(agency=>agency.name);
  const vehicles=await store.listVehicles();
  assert.equal(vehicles.length,62);
  for(const listed of vehicles){
    const vehicle=await store.getVehicle(listed.id);
    assert.ok(vehicle.agency,`${vehicle.code} sin agencia`);
    assert.ok(names.includes(vehicle.agency.name),`${vehicle.code}: ${vehicle.agency.name}`);
  }
  const swift=vehicles.find(item=>item.code==="U-31005"),detail=await store.getVehicle(swift.id);
  assert.equal(detail.agency.name,"1001Carros Daule");
  assert.deepEqual(Object.keys(detail.agency).sort(),["address","city","hours","lat","lng","name","phone"]);
  await store.close();
});

test("cada ficha adicional tiene tres fotos distintas con fuente y las referencias 3D conservan su modelo",async()=>{
  const store=memoryStore();
  await store.initialize();
  const vehicles=await store.listVehicles();
  assert.equal(vehicles.length,62);
  for(const vehicle of vehicles){
    if(vehicle.sketchfab_uid)assert.match(vehicle.sketchfab_uid,/^[a-f0-9]{32}$/,vehicle.code);
    assert.ok(vehicle.gallery.length>=(vehicle.sketchfab_uid?2:3),`${vehicle.code}: galería incompleta`);
    assert.equal(new Set(vehicle.gallery.map(photo=>photo.src)).size,vehicle.gallery.length);
    for(const photo of vehicle.gallery){assert.match(photo.src,/^https:\/\//);assert.match(photo.source,/^https:\/\//);}
  }
  assert.ok(vehicles.some(vehicle=>vehicle.code==="DEMO-K3-2024"));
  assert.ok(vehicles.some(vehicle=>vehicle.code==="DEMO-EX5-2026"));
  assert.ok(vehicles.some(vehicle=>vehicle.code==="DEMO-CARNIVAL-2022"));
  await store.close();
});

test("las galerías muestran varios ángulos y ninguna foto se repite entre carros",async()=>{
  const store=memoryStore();
  await store.initialize();
  const vehicles=await store.listVehicles(),seen=new Map();
  for(const vehicle of vehicles){
    assert.ok(vehicle.gallery.every(photo=>photo.angle),`${vehicle.code}: falta el ángulo`);
    if(vehicle.code!=="DEMO-EX5-2026")assert.ok(vehicle.gallery.length>=3,`${vehicle.code}: menos de 3 fotos`);
    for(const photo of vehicle.gallery){
      assert.ok(!seen.has(photo.src),`${vehicle.code} repite una foto de ${seen.get(photo.src)}`);
      seen.set(photo.src,vehicle.code);
      assert.match(photo.thumb||photo.src,/^https:\/\/upload\.wikimedia\.org\//);
    }
  }
  const average=[...seen.keys()].length/vehicles.length;
  assert.ok(average>=4.5,`promedio de fotos por carro: ${average}`);
  await store.close();
});


test("los nueve modelos 3D usados permanecen al inicio con cualquier orden",async()=>{
  const store=memoryStore();
  for(const sort of [undefined,"price-asc","price-desc","year-desc","mileage-asc"]){
    const cars=await store.listVehicles({catalogType:"usados",sort});
    assert.equal(cars.length,57);
    assert.ok(cars.slice(0,9).every(car=>car.sketchfab_uid),sort);
    assert.ok(cars.slice(9).every(car=>!car.sketchfab_uid),sort);
  }
  assert.equal((await store.listVehicles({catalogType:"nuevos"})).length,5);
  await store.close();
});
