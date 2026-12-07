export const ds = { mac: [2, 0, 0, 0, 0, 1], hardware: 'DsLite', version: 'Black', region: 'Jpn' };
export const ranges = [{ timer0_min: 3193, timer0_max: 3193, vcount_min: 96, vcount_max: 96 }];
export const datetime = { year: 2010, month: 9, day: 18, hour: 12, minute: 0, second: 1 };
export const context = {
  ds,
  ranges,
  key_spec: { available_buttons: [] },
  date_range: {
    start_year: 2010,
    end_year: 2010,
    start_month: 9,
    end_month: 9,
    start_day: 18,
    end_day: 18,
  },
  time_range: {
    hour_start: 12,
    hour_end: 12,
    minute_start: 0,
    minute_end: 0,
    second_start: 0,
    second_end: 3,
  },
};

export function row({ Startup: { base_seed, mt_seed, datetime, condition } }) {
  return {
    lcgSeed: base_seed.toString(16).toUpperCase().padStart(16, '0'),
    mtSeed: mt_seed.toString(16).toUpperCase().padStart(8, '0'),
    datetime,
    condition,
  };
}
