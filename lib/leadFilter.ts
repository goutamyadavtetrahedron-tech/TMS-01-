function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildLeadFilter(searchParams: URLSearchParams) {
  const filter: Record<string, any> = {};
  const leadType = searchParams.get('leadType');
  const status = searchParams.get('status');
  const priority = searchParams.get('priority');
  const source = searchParams.get('source');
  const serviceInterest = searchParams.get('serviceInterest');
  const repeatOnly = searchParams.get('repeatOnly');
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');
  const rawSearch = (searchParams.get('search') || '').trim().slice(0, 100);

  if (leadType && leadType !== 'all') {
    const types = leadType.split(',').map((t) => t.trim()).filter(Boolean);
    filter.leadType = types.length > 1 ? { $in: types } : types[0];
  }
  if (status && status !== 'all') {
    filter.status = status;
  }
  if (priority && priority !== 'all') {
    filter.priority = priority;
  }
  if (source && source !== 'all') {
    filter['utm.source'] = source;
  }
  if (serviceInterest && serviceInterest !== 'all') {
    filter.serviceInterest = serviceInterest;
  }
  if (repeatOnly === 'true') {
    filter.isRepeatLead = true;
  }
  if (dateFrom || dateTo) {
    const createdAt: Record<string, Date> = {};
    if (dateFrom) {
      const start = new Date(dateFrom);
      if (!isNaN(start.getTime())) createdAt.$gte = start;
    }
    if (dateTo) {
      const end = new Date(dateTo);
      if (!isNaN(end.getTime())) {
        end.setHours(23, 59, 59, 999);
        createdAt.$lte = end;
      }
    }
    if (Object.keys(createdAt).length > 0) {
      filter.createdAt = createdAt;
    }
  }
  if (rawSearch) {
    const regex = { $regex: escapeRegex(rawSearch), $options: 'i' };
    filter.$or = [
      { name: regex },
      { email: regex },
      { mobile: regex },
      { company: regex },
      { requirements: regex },
      { role: regex },
      { formSource: regex },
      { pagePath: regex },
      { 'utm.campaign': regex },
    ];
  }
  return filter;
}
