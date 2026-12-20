# A sector map that can add up

The primary/secondary/tertiary/quaternary framing is useful for asking questions. To calculate a country's economy, use an **exhaustive, mutually exclusive industry classification** as the accounting spine. [UN ISIC Rev.4](https://unstats.un.org/unsd/classifications/Family/Detail/27) is a widely used bridge for existing country data; [ISIC Rev.5](https://unstats.un.org/unsd/classifications/Family/Detail/2095) is now the newer international standard. Store the original national classification and version, then map it to an explicitly versioned ISIC bridge. A firm may sell into several themes, but its establishment's principal activity enters one industry in an official industry table ([ISIC rules](https://unstats.un.org/unsd/publication/seriesm/seriesm_4rev4e.pdf)).

## Additive production spine, using ISIC Rev.4 sections

| User lens | ISIC activity | Includes | Boundary to preserve |
| --- | --- | --- | --- |
| **Primary** | **A** agriculture, forestry, fishing | Crops, livestock, forestry, capture fish and aquaculture | Farm-gate production value is gross output, not agricultural value added. Food processing is C. |
| **Primary** | **B** mining and quarrying | Coal, oil/gas extraction, metal ore and stone/quarrying | Refining and fabrication are C; mineral trading is G. |
| **Secondary** | **C** manufacturing | Food/beverage/tobacco, textiles/apparel, chemicals/pharma, metals, electronics/semiconductors, vehicles, aerospace, machinery, furniture and other manufactured goods | A finished-product market spans producers, wholesalers and retailers. Assign each producer's value added once. |
| **Secondary** | **D–E** utilities/waste | Electricity/gas supply, water, sewerage, waste | Oil/gas *extraction* is B; power generation/supply is D. |
| **Secondary** | **F** construction | Buildings and civil engineering | Sale of existing property is not new construction output; real-estate services are L. |
| **Tertiary** | **G** trade | Wholesale, retail, auto sales and repairs; ecommerce retailers | Retail value added is a margin, not the entire value of goods sold. |
| **Tertiary** | **H–I** logistics and hospitality | Transport, warehousing, postal/courier; hotels, restaurants, cafes and catering | Hospitals are **Q**, not hospitality. Tourism spans several industries and needs a satellite account. |
| **Tertiary** | **J–K** information and finance | Telecom, broadcasting, publishing, software, data hosting; banking, insurance, funds and financial services | J contains many “quaternary” activities, but remains in the official service economy. |
| **Tertiary** | **L–N** property, professional and support services | Real estate, legal/accounting/consulting, R&D, engineering, employment, security and business support | R&D is M72; commercial property prices are asset prices, not value added. |
| **Tertiary** | **O–S** public and social/personal services | Government, education, healthcare, arts/entertainment, sports and other services | School enrolment and hospital beds measure capacity/use, not education/healthcare GDP directly. |
| **Other official activities** | **T–U** | Household employers and extraterritorial bodies where reported | Keep national-accounts coverage and exclusions explicit. |

The user's **FMCG, durables, gifting, fashion and jewellery** are *product/end-use lenses*. Their value chains can include A/B extraction, C manufacturing, G distribution and possibly services. “Healthcare” includes Q care, C21 pharmaceuticals and C32 medical devices. “Real estate and housing” spans F construction, L property services and an asset stock. “Tourism” crosses H, I, G and R. Keep each thematic market linked to the additive spine instead of treating thematic buckets as additional GDP.

## Quaternary as a cross-cutting overlay

| Theme | Typical underlying activities and product measures | Core caution |
| --- | --- | --- |
| IT/software, AI, data, cybersecurity | J software/hosting/telecom; M research and consulting; C26 hardware; digital adoption surveys, R&D, enterprise spend | An AI-enabled bank remains in K; its whole revenue does not become “AI GDP.” |
| Biotechnology | M72 research, C21 pharma, A agricultural biotech, Q clinical delivery | Patent/trial count is innovation activity, not biotech value added. |
| EV and batteries | C29 vehicles, C27 electrical equipment/batteries, D charging electricity, G vehicle distribution, M engineering | EV unit sales/stock are product adoption, not additive production across the chain. |
| Space and aerospace | C30 equipment, H transport/launch-related services, J satellite communications, M R&D | Defence and civilian procurement differ; national security data may be withheld. |
| Climate/energy tech | C equipment, D power, F retrofit/construction, M engineering/software, A/B inputs | Define a technology/product taxonomy and avoid counting the same turbine at manufacture, installation and power generation as one market. |

Some official agencies publish their own cross-cutting satellite measures, such as [China's digital-economy core-industry value added](https://www.stats.gov.cn/xxgk/sjfb/zxfb2020/202512/t20251230_1962177.html). Those figures use a documented scope that can be compared to—but should not be summed over—the ordinary industry table.

## National crosswalks to record

**India NIC-2008, US NAICS, China GB/T 4754, UK SIC 2007, Japan JSIC, Brazil CNAE 2.0, EU NACE Rev.2/Rev.2.1** have differing boundaries and revision dates. A crosswalk may split one code across several targets; keep the weights and uncertainty. Never silently append a new classification's data to an old series. The original source code remains the authoritative label for each observation.
