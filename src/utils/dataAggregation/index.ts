interface AggregationOptions {
  groupBy?: string;
  aggregateBy: string;
  operation: 'sum' | 'avg' | 'min' | 'max' | 'count';
}

export const aggregateData = <T extends Record<string, any>>(
  data: T[],
  options: AggregationOptions
): any[] => {
  if (!options.groupBy) {
    // Aggregate entire dataset
    return [
      {
        name: 'Total',
        value: performOperation(data.map((item) => item[options.aggregateBy]), options.operation),
      },
    ];
  }

  // Group by specified field
  const grouped = data.reduce((acc, item) => {
    const groupKey = item[options.groupBy as keyof T];
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }
    acc[groupKey].push(item[options.aggregateBy as keyof T]);
    return acc;
  }, {} as Record<string, any[]>);

  return Object.entries(grouped).map(([key, values]) => ({
    name: key,
    value: performOperation(values, options.operation),
  }));
};

const performOperation = (values: any[], operation: string): number => {
  const numericValues = values.map((v) => Number(v)).filter((v) => !isNaN(v));

  switch (operation) {
    case 'sum':
      return numericValues.reduce((acc, val) => acc + val, 0);
    case 'avg':
      return numericValues.length > 0 ? numericValues.reduce((acc, val) => acc + val, 0) / numericValues.length : 0;
    case 'min':
      return numericValues.length > 0 ? Math.min(...numericValues) : 0;
    case 'max':
      return numericValues.length > 0 ? Math.max(...numericValues) : 0;
    case 'count':
      return numericValues.length;
    default:
      return 0;
  }
};

export const calculatePercentage = (value: number, total: number): number => {
  if (total === 0) return 0;
  return (value / total) * 100;
};

export const calculateGrowthRate = (current: number, previous: number): number => {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
};

export const groupByDate = <T extends Record<string, any>>(
  data: T[],
  dateKey: keyof T,
  groupBy: 'day' | 'week' | 'month' | 'year' = 'day'
): any[] => {
  const grouped = data.reduce((acc, item) => {
    const date = new Date(item[dateKey]);
    let key: string;

    switch (groupBy) {
      case 'day':
        key = date.toISOString().split('T')[0];
        break;
      case 'week':
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay());
        key = weekStart.toISOString().split('T')[0];
        break;
      case 'month':
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        break;
      case 'year':
        key = String(date.getFullYear());
        break;
      default:
        key = date.toISOString().split('T')[0];
    }

    if (!acc[key]) {
      acc[key] = { count: 0, data: [] };
    }
    acc[key].count += 1;
    acc[key].data.push(item);
    return acc;
  }, {} as Record<string, { count: number; data: T[] }>);

  return Object.entries(grouped).map(([date, info]) => ({
    date,
    count: info.count,
    data: info.data,
  }));
};
