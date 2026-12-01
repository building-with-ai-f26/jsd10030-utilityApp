export function profileLink(origin) {
  return origin ? '#profile/' + origin : '#profile';
}

export function readCatalogRoute(hash, toolIds) {
  const page = hash.slice(1);
  if (page !== 'profile' && !page.startsWith('profile/')) return { profile: false, page };
  const origin = page.slice('profile/'.length);
  const known = origin === 'saved-results' || origin === 'trips' || toolIds.has(origin);
  return { profile: true, page: known ? origin : '' };
}

export function profileReturnLink(page) {
  return page === 'trips' ? '../#account-panel' : '#' + page;
}
