import type { IconGlyph } from '@bayesforce/ui';
import type { MarketNavigationItem } from './marketNavigation';
import { DashboardSquare01Icon, ChartLineData01Icon, ChartCandlestickIcon, PieChart01Icon, BankIcon, MoneyExchange01Icon, GoldIngotsIcon, OilBarrelIcon, ChartHighLowIcon, BitcoinCircleIcon, FilterIcon, BellIcon } from '@hugeicons/core-free-icons';

export const marketIcons: Record<MarketNavigationItem['id'], IconGlyph> = {
    overview: DashboardSquare01Icon,
    indices: ChartLineData01Icon,
    equities: ChartCandlestickIcon,
    'funds-etfs': PieChart01Icon,
    'fixed-income-credit': BankIcon,
    'currencies-fx': MoneyExchange01Icon,
    'gold-metals': GoldIngotsIcon,
    commodities: OilBarrelIcon,
    derivatives: ChartHighLowIcon,
    'digital-assets': BitcoinCircleIcon,
    'my-screens': FilterIcon,
    alerts: BellIcon
  };
