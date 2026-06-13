import type { Country } from '../../types';
import { createYearDataMap, getPopulationForYear } from '../../utils/data-transformers';

import styles from './country-list.module.css';
import { useMemo } from 'react';
import { List } from 'react-window';
import { type CountryRowCustomProps, RowComponent } from '../country-row/country-row.tsx';
import { rowHeight } from '../../utils/row-height.ts';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedRegion: string;
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
};

export const CountryList = ({
  countries,
  searchQuery,
  selectedColumns,
  selectedRegion,
  selectedYear,
  sortField,
  sortOrder,
}: CountryListProps) => {
  const filteredCountries = useMemo(
    () =>
      countries
        .filter((country) => {
          const matchesSearch = country.id.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesRegion =
            !selectedRegion || country.data.some((yearData) => yearData.region === selectedRegion);
          return matchesSearch && matchesRegion;
        })
        .map((country) => {
          const population =
            getPopulationForYear(createYearDataMap(country.data), selectedYear) || 0;

          return { ...country, population };
        })
        .sort((a, b) => {
          if (sortField === 'name') {
            return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
          } else {
            return sortOrder === 'asc' ? a.population - b.population : b.population - a.population;
          }
        }),
    [countries, searchQuery, selectedRegion, selectedYear, sortField, sortOrder]
  );

  return (
    <div className={styles.countryList}>
      <List<CountryRowCustomProps>
        rowComponent={RowComponent}
        rowCount={filteredCountries.length}
        rowHeight={rowHeight}
        rowProps={{ countries: filteredCountries, selectedYear, selectedColumns }}
      />
    </div>
  );
};
