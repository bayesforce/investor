<script lang="ts">
  import { asset } from '$app/paths';
  import { mapManifest } from './mapGeography';
  const indiaCatalogue = mapManifest.countryCatalogues.find(
    (entry) => entry.districts > 0
  )!;
  const downloads = [
    ...new Map(
      mapManifest.archives.map((archive) => [archive.file, archive])
    ).values()
  ];
  const download = (file: string) => asset(file as Parameters<typeof asset>[0]);
</script>

<div class="map-popover-content">
  <strong>World, regions & cities</strong>
  <p>
    Natural Earth {mapManifest.naturalEarth.release} · {mapManifest.naturalEarth
      .scale}. Public domain. Generalized de facto geography; legal boundary
    dates are not supplied.
  </p>
  <a
    href="https://www.naturalearthdata.com/about/terms-of-use/"
    target="_blank"
    rel="noreferrer"
  >
    Natural Earth source & terms
  </a>
  <strong>India districts</strong>
  <p>
    geoBoundaries · Pathways Data Pvt. Ltd. & lgdirectory.gov.in. Source year
    2021, build 12 Dec 2023. {mapManifest.indiaDistricts.featureCount} mapped district
    shapes are available. The raw source contains 735 shapes including one no-data
    placeholder; its metadata reports 736.
  </p>
  <p>
    State ancestry is inferred using the geoBoundaries state reference
    (DataMeet, CC BY 2.5 India), with at least 90% of the reference-covered area
    and at least 50% reference coverage. {mapManifest.indiaDistricts
      .unassignedRegionParents.length} ambiguous matches retain India as their parent.
  </p>
  <a
    href="https://opendatacommons.org/licenses/odbl/1-0/"
    target="_blank"
    rel="noreferrer"
  >
    Open Database Licence 1.0
  </a>
  <div class="downloads">
    {#each downloads as archive}<a href={download(archive.file)} download>
        {archive.id === 'cities' ? 'Cities' : 'Administrative boundaries'} · PMTiles
      </a>{/each}<a href={download(indiaCatalogue.file)} download>
      India place catalogue · JSON
    </a>
  </div>
  <p>
    Display boundaries are reconciled derivatives. Complete coverages have
    connected simplification gaps assigned to adjacent display areas within the
    Natural Earth country policy. Explicit no-data and detached missing coverage
    remain unassigned. These adjustments do not establish official
    administrative boundaries.
  </p>
  <p>
    Worldwide, parent fills are unions of the same underlying cells. Shared
    borders are generated once from their final tile geometry. Original source
    shapes remain available from their publishers.
  </p>
  <a
    href="https://creativecommons.org/licenses/by/2.5/in/"
    target="_blank"
    rel="noreferrer"
  >
    DataMeet reference licence
  </a>
  <p>
    Zoom reveals available detail; it does not add accuracy to source geometry.
    These snapshots do not certify current administrative arrangements.
  </p>
</div>

<style>
  .map-popover-content {
    width: 285px;
    max-width: calc(100vw - 56px);
    max-height: min(560px, 65vh);
    overflow: auto;
    color: var(--bf-graphite);
    font-size: 11px;
    line-height: 1.65;
  }
  strong {
    display: block;
    font-size: 12px;
    font-weight: 500;
    margin-top: 14px;
  }
  strong:first-child {
    margin-top: 0;
  }
  p {
    color: var(--bf-slate-gray);
    margin: 7px 0;
  }
  a {
    color: var(--bf-accent-text);
    font-size: 11px;
    text-decoration: none;
  }
  a:hover {
    text-decoration: underline;
  }
  a:focus-visible {
    outline: 2px solid var(--bf-slate-gray);
    outline-offset: 2px;
  }
  .downloads {
    display: grid;
    gap: 5px;
    border-top: 1px solid var(--bf-border-gray);
    margin-top: 12px;
    padding-top: 10px;
  }
</style>
