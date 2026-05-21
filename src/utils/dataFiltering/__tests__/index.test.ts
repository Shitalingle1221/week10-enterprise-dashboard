import { describe, it, expect } from 'vitest';
import { filterData, sortData, paginateData, getUniqueValues } from '../index';

describe('dataFiltering', () => {
  const testData = [
    { id: 1, name: 'Alice', category: 'A', status: 'active', createdAt: '2024-01-01' },
    { id: 2, name: 'Bob', category: 'B', status: 'inactive', createdAt: '2024-01-02' },
    { id: 3, name: 'Charlie', category: 'A', status: 'active', createdAt: '2024-01-03' },
  ];

  it('should filter data by search term', () => {
    const result = filterData(testData, { search: 'Alice' });
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Alice');
  });

  it('should filter data by category', () => {
    const result = filterData(testData, { category: 'A' });
    expect(result).toHaveLength(2);
    expect(result.every((item) => item.category === 'A')).toBe(true);
  });

  it('should filter data by status', () => {
    const result = filterData(testData, { status: 'active' });
    expect(result).toHaveLength(2);
    expect(result.every((item) => item.status === 'active')).toBe(true);
  });

  it('should sort data ascending', () => {
    const result = sortData(testData, 'name', 'asc');
    expect(result[0].name).toBe('Alice');
    expect(result[1].name).toBe('Bob');
    expect(result[2].name).toBe('Charlie');
  });

  it('should sort data descending', () => {
    const result = sortData(testData, 'name', 'desc');
    expect(result[0].name).toBe('Charlie');
    expect(result[1].name).toBe('Bob');
    expect(result[2].name).toBe('Alice');
  });

  it('should paginate data', () => {
    const result = paginateData(testData, 1, 2);
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(2);
  });

  it('should get unique values', () => {
    const result = getUniqueValues(testData, 'category');
    expect(result).toEqual(expect.arrayContaining(['A', 'B']));
  });
});
