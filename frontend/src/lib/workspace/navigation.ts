export const workspaceNavigation = [
  { id: 'markets', label: 'Markets', href: '/' },
  { id: 'economic-atlas', label: 'Economic Atlas', href: '/economic-atlas' },
  { id: 'portfolios', label: 'Portfolios', href: '/portfolios' },
  { id: 'quant-studio', label: 'Quant Studio', href: '/quant-studio' }
] as const;

export type WorkspaceSection = (typeof workspaceNavigation)[number]['id'];

export function getWorkspaceSection(pathname: string) {
  if (pathname === '/map') return 'economic-atlas';
  if (pathname === '/' || pathname.startsWith('/markets/')) return 'markets';
  return workspaceNavigation.find((item) => item.href !== '/' && (pathname === item.href || pathname.startsWith(`${item.href}/`)))?.id;
}
