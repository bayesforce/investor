# Electricity generation, demand and power markets

## The physical system

Generation by source (coal, gas, nuclear, hydro, wind, solar and others), demand/load, imports/exports, curtailment, storage charging, installed capacity and emissions describe different things. **MW** is power at an instant or over an interval; **MWh/TWh** is energy over time. Generation is not equal to demand in every public file: net imports, losses, pumping/storage and behind-the-meter generation change the boundary. Gross and net generation can also differ.

| Cost rung | Source and scope | Resolution / payload | Main caution |
| --- | --- | --- | --- |
| Free | [OWID annual energy dataset](../evidence/owid-energy-selected-latest.csv) | Country/year, production and generation mix through latest country-specific year | Global comparisons; third-party source licences. |
| Free | [Ember monthly CSV/API](https://ember-energy.org/data/monthly-electricity-data/) | Monthly generation/demand/source/emissions for 88 published geographies; API no current rate cap | 87 matched roster pages in downloaded file, publication and country lag differ. |
| Free | [EIA electricity API](https://www.eia.gov/opendata/documentation.php), [India CEA](https://www.cea.nic.in/divisionPage/530?lang=en), [Brazil ONS](https://www.ons.org.br/Paginas/topo/arquitetura-aberta.aspx) | US hourly balancing-area plus plant/retail datasets; India daily/monthly; Brazil dataset-specific | Plant/BA/market/geography and gross/net definitions differ. |
| Free | [ENTSO-E Transparency API](https://transparencyplatform.zendesk.com/hc/en-us/articles/12845911031188-How-to-get-security-token), [Elexon Insights API](https://developer.data.elexon.co.uk/) | European/GB load, generation and market information; ENTSO-E 400 requests/min/token; Elexon keyless REST | Market bidding zone and time zone, not national tariff. |
| Free | [Ember Europe hourly wholesale price](https://ember-energy.org/data/european-wholesale-electricity-price-data/), [India IEX 15-minute DAM](https://www.iexindia.com/market-data/day-ahead-market/market-snapshot?dp=YESTERDAY&fromDate=1&interval=ONE_FOURTH_HOUR&showGraph=true&toDate=1), [Brazil CCEE hourly PLD](https://dadosabertos.ccee.org.br/dataset/pld_horario), [Japan JEPX](https://www.jepx.jp/electricpower/market-data/spot/) | Day-ahead or settlement prices, local interval and start date differ | IEX public page is not a bulk API; CCEE price is submarket-specific; JEPX area price differs from system price. |
| €4,500–€6,000/year per country | [Electricity Maps](https://www.electricitymaps.com/pricing) | Hourly standardized load, power price or mix signal; three trailing months included in live plan | Signal and country priced separately; 15/5-minute and longer history quoted. |

## Price concepts that must remain separate

- **Day-ahead**: Auction price for tomorrow's delivery block and bidding zone, published before delivery.
- **Intraday/real-time**: Price from later trades or dispatch, which can change near delivery; US nodal LMPs are location and interval specific.
- **Imbalance/settlement**: Ex-post system accounting price, such as a GB system price or Brazilian PLD; market design determines its use.
- **Retail tariff**: Bill to a household/business including network charges, taxes and policy costs; it is not the wholesale price.

The [monthly Ember extract](../evidence/ember-monthly-electricity-selected-latest.csv) contains the latest nonblank source rows for the roster, including total generation, demand, net imports and selected fuels. To create a monthly price series from hourly observations, choose a method: simple mean, load-weighted mean, or volume-weighted mean. Preserve negative prices and daylight-saving transitions. Forecast demand, actual demand, initial generation and corrected generation require separate release versions.
