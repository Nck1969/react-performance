import type { Country } from '../../types';
import { DataTable } from '../data-table/data-table';
import { formatNumber } from '../../utils/format-utils';

import styles from './country-card.module.css';
import { memo } from 'react';

type CountryCardProps = {
  country: Country;
  population: number;
  selectedYear: number;
  selectedColumns: string[];
};

const CountryCard = memo<CountryCardProps>(
  ({ country, population, selectedYear, selectedColumns }) => {
    const co2 = country.data.find((yearData) => yearData.year === selectedYear)?.co2;

    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <h3 className={styles.title}>{country.id}</h3>
          {country.iso_code && <span className={styles.isoCode}>{country.iso_code}</span>}
        </div>

        <div className={styles.stats}>
          <div>
            Population ({selectedYear}): {formatNumber(population)}
          </div>
          <div>
            CO₂ Emissions ({selectedYear}): {formatNumber(co2)} tonnes
          </div>
        </div>

        <DataTable data={country.data} year={selectedYear} columns={selectedColumns} />
      </div>
    );
  }
);
CountryCard.displayName = 'CountryCard';

export { CountryCard };