export type GeographicBounds = [
  west: number,
  south: number,
  east: number,
  north: number
];
export type MapCamera = {
  center: [number, number];
  zoom: number;
  bearing: number;
  pitch: number;
};
export type MapPlace = Readonly<{
  id: string;
  name: string;
  level: 'country' | 'region' | 'district';
  sourceId: string;
  parentId: string | null;
  countryId?: string;
  bounds: GeographicBounds;
  label: [number, number];
  classification?: string;
  parentMethod?: string;
  parentOverlap?: number;
  parentReferenceCoverage?: number;
}>;
export type WorldPlace = MapPlace &
  Readonly<{
    sourceName: string;
    sourceCode: string;
    iso3: string | null;
    region: string;
    subregion: string;
    sovereign: string;
    labelRank: number;
  }>;
export type MapLayerState = {
  boundaries: boolean;
  labels: boolean;
  regions: boolean;
  districts: boolean;
  cities: boolean;
};
export type TileArchive = {
  id: string;
  sourceLayer: string;
  sharedSourceId?: string;
  level: 'country' | 'region' | 'district' | 'city';
  countryId: string | null;
  url: string;
  minZoom: number;
  maxZoom: number;
  bounds: GeographicBounds;
};
export type MapTheme = {
  white: string;
  ivory: string;
  graphite: string;
  slate: string;
  border: string;
  red: string;
};
export type MapActions = {
  zoomIn: () => void;
  zoomOut: () => void;
  reset: () => void;
  focusPlace: (place: MapPlace) => void;
  restore: (camera: MapCamera) => void;
};
export type MapViewport = {
  zoom: number;
  minZoom: number;
  maxZoom: number;
  bounds: GeographicBounds;
  center: [number, number];
};
