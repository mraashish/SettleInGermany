/** Where the map opens for each city (slugs as in src/content/germanCities.ts). [latitude, longitude]. */
const CENTRES: Record<string, [number, number]> = {
  aachen: [50.7753, 6.0839], augsburg: [48.3705, 10.8978], bamberg: [49.8988, 10.9028], bayreuth: [49.9456, 11.5713],
  berlin: [52.52, 13.405], bielefeld: [52.0302, 8.5325], bochum: [51.4818, 7.2162], bonn: [50.7374, 7.0982],
  braunschweig: [52.2689, 10.5268], bremen: [53.0793, 8.8017], chemnitz: [50.8278, 12.9214], cottbus: [51.7563, 14.3329],
  darmstadt: [49.8728, 8.6512], dortmund: [51.5136, 7.4653], dresden: [51.0504, 13.7373], duisburg: [51.4344, 6.7623],
  dusseldorf: [51.2277, 6.7735], erfurt: [50.9848, 11.0299], erlangen: [49.5897, 11.012], essen: [51.4556, 7.0116],
  'frankfurt-am-main': [50.1109, 8.6821], freiberg: [50.9119, 13.3428], 'freiburg-im-breisgau': [47.999, 7.8421],
  giessen: [50.5841, 8.6784], gottingen: [51.5413, 9.9158], 'halle-saale': [51.4969, 11.9688], hamburg: [53.5511, 9.9937],
  hannover: [52.3759, 9.732], heidelberg: [49.3988, 8.6724], ilmenau: [50.6839, 10.9142], ingolstadt: [48.7665, 11.4258],
  jena: [50.9271, 11.5892], karlsruhe: [49.0069, 8.4037], kassel: [51.3127, 9.4797], kiel: [54.3233, 10.1228],
  koln: [50.9375, 6.9603], konstanz: [47.6779, 9.1732], leipzig: [51.3397, 12.3731], lubeck: [53.8655, 10.6866],
  magdeburg: [52.1205, 11.6276], mainz: [49.9929, 8.2473], mannheim: [49.4875, 8.466], marburg: [50.8021, 8.7667],
  mittweida: [50.9856, 12.9811], munchen: [48.1374, 11.5755], munster: [51.9607, 7.6261], nurnberg: [49.4521, 11.0767],
  oldenburg: [53.1435, 8.2146], osnabruck: [52.2799, 8.0472], paderborn: [51.7189, 8.7575], passau: [48.5665, 13.4312],
  potsdam: [52.3906, 13.0645], regensburg: [49.0134, 12.1016], rostock: [54.0924, 12.0991], saarbrucken: [49.2402, 6.9969],
  siegen: [50.8748, 8.0243], stuttgart: [48.7758, 9.1829], trier: [49.7499, 6.6371], tubingen: [48.5216, 9.0576],
  ulm: [48.4011, 9.9876], weimar: [50.9795, 11.3235], wiesbaden: [50.0782, 8.2398], wuppertal: [51.2562, 7.1508],
  wurzburg: [49.7913, 9.9534], zwickau: [50.7189, 12.4964],
};

/** Germany's centre, for users without a city. */
export const GERMANY: { lat: number; lng: number; zoom: number } = { lat: 51.1657, lng: 10.4515, zoom: 5.3 };

export function cityCentre(slug: string | null | undefined): { lat: number; lng: number; zoom: number } {
  const c = slug ? CENTRES[slug] : undefined;
  return c ? { lat: c[0], lng: c[1], zoom: 12 } : GERMANY;
}

export const hasCentre = (slug: string | null | undefined) => !!slug && slug in CENTRES;
