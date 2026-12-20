# Proposed data model

This is a **planning schema**, not a migration. Collection and normalization code belongs in Investor; durable database schema and migrations belong in bayesforce-data.

## Shared keys and provenance

| Entity | Required fields | Why it matters |
| --- | --- | --- |
| `geography` | Internal ID; ISO3/M49 and source-specific codes; territory type; valid dates | Customs areas, sovereign states and statistical economies differ. UN Comtrade uses India `699`/US `842`; WDI uses `IND`/`USA`. |
| `source_release` | Publisher, dataset, endpoint/file URL, retrieved at, published at, source update, reference period, vintage/revision, license, checksum | Revisions and publication lag are material. |
| `classification` | Scheme (HS, NCM, CN, HTS, SITC), version, code, parent, description, valid from/to | Prevent an HS revision or national line from silently matching another. |
| `observation_status` | Observed, provisional, revised, estimated, imputed, suppressed, unavailable, zero; source flag | Empty is not zero; modelled nowcasts should remain visible as estimates. |

## Subject tables

### Merchandise flow

`reporter_customs_area`, `partner_area`, `partner_role` (origin/consignment/destination), `flow` (import/export/re-export), `trade_system` (general/special), `classification_id`, `period_start/end`, `frequency`, `trade_value`, `currency`, `valuation_basis` (FOB/CIF/other), `net_weight_kg`, `quantity`, `quantity_unit`, `transport_mode`, `customs_procedure`, `source_release_id`, `status`.

An annual world-partner total and a sum of bilateral lines should be stored as distinct observations, not duplicate rows with identical keys. A harmonized BACI flow gets its own publisher and adjustment method; it is not a raw reporter declaration. Keep an explicit link from derived HS2/HS6 aggregates to source lines and flag confidentiality.

### External account

`resident_economy`, `counterpart` (if reported), `manual_version` (BPM5/BPM6/BPM7), `account`, `component`, `instrument`, `asset_liability_side`, `credit_debit_or_net`, `period`, `frequency`, `currency`, `unit_scale`, `seasonal_adjustment`, `value`, `source_release_id`, `status`.

Store published credits and debits when available, not only a net. Preserve the publisher's financial-account and reserve sign convention. BoP goods are not the customs-flow table.

### External investment and banking position

`reporter_residence`, `counterpart_residence`, `counterpart_basis` (immediate/ultimate/issuer), `instrument`, `holder_sector`, `issuer_sector`, `currency`, `position_date`, `position_value`, `asset_liability_side`, `valuation`, `adjusted_change`, `change_method`, `source_release_id`, `status`.

The raw position, adjusted change and BoP transaction are different measures. Never compute a “flow” by subtracting two positions without isolating exchange-rate, market-price and other changes.

### Tariff measure

`importing_customs_area`, `origin_country_or_group`, `national_tariff_line_classification_id`, `measure_type`, `rate_type` (ad valorem/specific/compound/AVE), `rate_value`, `rate_unit`, `quota_volume`, `quota_unit`, `in_out_quota`, `legal_reference`, `announced_at`, `effective_from`, `effective_to`, `exclusion_rule`, `preference_rule`, `source_release_id`, `status`.

Model overlapping duties as separate measures with a precedence/combination rule rather than overwriting MFN. An average applied tariff is stored as a separate country-level statistic, not as a tariff rule. A bound WTO schedule is labeled `bound`.

### Physical transit signal

`port_or_chokepoint`, `route`, `vessel_or_aggregate`, `metric` (call, tonnage, shipment estimate, nowcast), `period`, `unit`, `model_version`, `source_release_id`, `status`. A route signal has no automatic `importer` or HS product unless the source actually provides it.

## Useful derived views

- `country_external_dashboard`: latest *comparable* period per account with publication date and age.
- `product_partner_concentration`: selected value/quantity, source, period, HS version and trade system.
- `tariff_exposure_scenario`: import base period × dated duty change plus origin/eligibility assumptions; the result is an estimate, never a tax receipt.
- `trade_shock_watch`: official monthly product/partner change beside separately labeled PortWatch proxy.

Every view should expose its inputs, source URLs and calculation version. A later revised release must not overwrite the value that was available on an earlier decision date.
