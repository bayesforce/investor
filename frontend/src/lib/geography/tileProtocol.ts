import { addProtocol, removeProtocol } from 'maplibre-gl';
import { PMTiles, Protocol, SharedPromiseCache } from 'pmtiles';

// A shared directory cache bounds metadata across every country archive.
// MapLibre owns the separate cache of decoded tiles for the active viewport.
const directoryEntries = 64;
let cache = new SharedPromiseCache(directoryEntries);
let users = 0;
let protocol: Protocol | undefined;
export function connectTileProtocol(urls: readonly string[]) {
  if (!protocol) protocol = new Protocol();
  for (const url of urls) {
    if (!protocol.get(url)) protocol.add(new PMTiles(url, cache));
  }
  if (users++ === 0) addProtocol('pmtiles', protocol.tile);
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--users === 0) {
      removeProtocol('pmtiles');
      protocol = undefined;
      cache = new SharedPromiseCache(directoryEntries);
    }
  };
}

export function resetTileArchives(urls: readonly string[]) {
  // PMTiles caches failed directory/header promises as well as successes.
  // An explicit retry must get fresh instances instead of reusing that failure.
  cache = new SharedPromiseCache(directoryEntries);
  if (protocol) for (const url of urls) protocol.add(new PMTiles(url, cache));
}
