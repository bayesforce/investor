import type { IconGlyph } from '@bayesforce/ui';
import { Agreement01Icon, BankIcon, BridgeIcon, CargoShipIcon, ChartColumnIncreasingIcon, DashboardSquare01Icon, EnergyIcon, Factory01Icon, MapIcon, MapsLocation01Icon, News01Icon, ShoppingBasket01Icon, TaxesIcon, UserGroup02Icon } from '@hugeicons/core-free-icons';
import type { EconomicAtlasNavigationItem } from './atlasNavigation';

export const economicAtlasIcons: Record<EconomicAtlasNavigationItem['id'], IconGlyph> = {
  overview: DashboardSquare01Icon,
  map: MapIcon,
  geography: MapsLocation01Icon,
  demographics: UserGroup02Icon,
  macroeconomy: ChartColumnIncreasingIcon,
  industries: Factory01Icon,
  'public-finance': TaxesIcon,
  'money-banking': BankIcon,
  consumption: ShoppingBasket01Icon,
  'energy-resources': EnergyIcon,
  infrastructure: BridgeIcon,
  'trade-capital': CargoShipIcon,
  geopolitics: Agreement01Icon,
  developments: News01Icon
};
