interface FilterOptions {
  search?: string;
  startDate?: Date;
  endDate?: Date;
  category?: string;
  status?: string;
}

export const filterData = <T extends Record<string, any>>(
  data: T[],
  options: FilterOptions
): T[] => {
  return data.filter((item) => {
    // Search filter
    if (options.search) {
      const searchLower = options.search.toLowerCase();
      const searchableValues = Object.values(item).join(' ').toLowerCase();
      if (!searchableValues.includes(searchLower)) {
        return false;
      }
    }

    // Date range filter
    if (options.startDate || options.endDate) {
      const itemDate = new Date(item.createdAt || item.date);
      if (options.startDate && itemDate < options.startDate) {
        return false;
      }
      if (options.endDate && itemDate > options.endDate) {
        return false;
      }
    }

    // Category filter
    if (options.category && item.category !== options.category) {
      return false;
    }

    // Status filter
    if (options.status && item.status !== options.status) {
      return false;
    }

    return true;
  });
};

export const sortData = <T extends Record<string, any>>(
  data: T[],
  sortBy: keyof T,
  sortOrder: 'asc' | 'desc' = 'asc'
): T[] => {
  return [...data].sort((a, b) => {
    const aVal = a[sortBy];
    const bVal = b[sortBy];

    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });
};

export const paginateData = <T>(data: T[], page: number, pageSize: number): T[] => {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return data.slice(startIndex, endIndex);
};

export const getUniqueValues = <T extends Record<string, any>>(data: T[], key: keyof T): any[] => {
  return Array.from(new Set(data.map((item) => item[key])));
};

export const aggregateByKey = <T extends Record<string, any>>(
  data: T[],
  groupKey: keyof T,
  valueKey: keyof T
): Array<{ label: string; value: number }> => {
  const totals = data.reduce<Record<string, number>>((acc, item) => {
    const label = String(item[groupKey]);
    const value = Number(item[valueKey]) || 0;
    acc[label] = (acc[label] ?? 0) + value;
    return acc;
  }, {});

  return Object.entries(totals).map(([label, value]) => ({ label, value }));
};

export const calculateConversionRate = (wonDeals: number, totalDeals: number): number => {
  if (totalDeals <= 0) {
    return 0;
  }

  return Number(((wonDeals / totalDeals) * 100).toFixed(2));
};
