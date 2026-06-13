import type { CountryRowCustomProps } from '../components/country-row/country-row.tsx';

const COLUMNS_HEIGHT = 38;
const ROW_WITHOUT_COLUMNS_HEIGHT = 128;
const ROW_MARGIN_BOTTOM = 16;

function rowHeight(_index: number, { selectedColumns }: CountryRowCustomProps) {
  const columnsCount = selectedColumns.length;

  return ROW_WITHOUT_COLUMNS_HEIGHT + columnsCount * COLUMNS_HEIGHT + ROW_MARGIN_BOTTOM;
}

export { rowHeight };
