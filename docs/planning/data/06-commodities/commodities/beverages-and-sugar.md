# Coffee, cocoa, sugar and tea

These products have strong grade/origin distinctions. **Arabica and Robusta**, raw and white sugar, and individual tea auction prices need separate series. An ICE coffee/cocoa/sugar settlement and an industry indicator are different price constructions.

| Product | Free measured reference | Other free source | Paid or exchange route / caution |
| --- | --- | --- | --- |
| Coffee | World Bank Arabica and Robusta, monthly Jan 1960–Nov 2026 | [ICO daily I-CIP/group indicators](https://ico.org/resources/public-market-information/) and FAOSTAT green coffee output | [ICO shop](https://shop.ico.org/?product_cat=price-data): £1,000/year monthly 15-year, £1,300/year daily 10-year, £2,500/year complete daily archive; ICE Arabica/Robusta futures. |
| Cocoa | World Bank monthly Jan 1960–Nov 2026 | [ICCO daily indicator](https://www.icco.org/faq/) and FAOSTAT cocoa-bean output | ICE New York/London cocoa; ICCO indicator is based on futures, not a physical spot transaction. |
| Sugar | World Bank **world, US and EU** monthly series Jan 1960–Nov 2026 | FAOSTAT sugar cane, USDA PSD, national cane/mill prices | ICE raw/white sugar futures; cane tonnage differs from refined sugar output. |
| Tea | World Bank 3-auction average and **Colombo, Kolkata, Mombasa** monthly series Jan 1960–Nov 2026 | FAOSTAT tea-leaf output, national auction boards | Preserve leaf grade, auction, origin and currency; use assessor or licensed auction data for deeper history. |

World Bank series are in the [measured inventory](../evidence/world-bank-pink-sheet-nonmetal-coverage.csv). [API Ninjas paid endpoint](https://api-ninjas.com/api/commodityprice) includes coffee, cocoa and sugar named futures, with 1m–1d OHLCV up to 1,000 bars/call; its $59/month Developer tier forbids storing data. Broker/exchange or benchmark rights are a separate commercial check. For coffee especially, keep the ICO indicator group and ICE contract identity rather than plotting both under one “coffee price.”
