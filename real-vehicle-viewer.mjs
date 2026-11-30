// El catálogo guarda el identificador del modelo publicado por su autor.
// Las fotos y el 3D son referencias del modelo, no de la unidad anunciada.
export function modelForVehicle(car) {
  if (!/^[a-f0-9]{32}$/.test(car?.sketchfab_uid || "")) return null;
  const { sketchfab_uid: uid, sketchfab_label: label, sketchfab_year: year } = car;
  return { uid, label: label || `${car.brand} ${car.model}`, year, source: `https://sketchfab.com/models/${uid}` };
}

export async function mountRealVehicleViewer(container, car) {
  const asset = modelForVehicle(car);
  if (!asset) return null;
  const frame = document.createElement("iframe");
  frame.className = "v360-real-model";
  frame.title = `Modelo 3D referencial: ${asset.label}`;
  frame.allow = "autoplay; fullscreen; xr-spatial-tracking";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.src = `https://sketchfab.com/models/${asset.uid}/embed?autostart=1&ui_hint=2&autospin=0.2`;
  container.prepend(frame);

  // load confirma que se abrió el iframe, no que el modelo se haya renderizado.
  // El enlace a la fuente queda visible en el modal por si la carga falla.
  await Promise.race([
    new Promise(resolve => frame.addEventListener("load", resolve, { once: true })),
    new Promise(resolve => setTimeout(resolve, 12000))
  ]);
  if (!container.isConnected) { frame.remove(); return null; }
  return { kind: "sketchfab", asset, destroy() { frame.remove(); } };
}
