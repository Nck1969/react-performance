import type { RowComponentProps } from 'react-window';
import type { CountryWithPopulation } from '../../types';
import { CountryCard } from '../country-card/country-card.tsx';

type CountryRowCustomProps = {
  countries: CountryWithPopulation[];
  selectedYear: number;
  selectedColumns: string[];
};

function RowComponent({
  index,
  countries,
  selectedYear,
  selectedColumns,
  style,
}: RowComponentProps<CountryRowCustomProps>) {
  return (
    <div style={style}>
      <CountryCard
        country={countries[index]}
        selectedYear={selectedYear}
        selectedColumns={selectedColumns}
      />
    </div>
  );
}

export { RowComponent };

export type { CountryRowCustomProps };
