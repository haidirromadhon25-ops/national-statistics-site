// StatAtlas data — real figures from the World Bank, World Development Indicators.
// Population and GDP: 2024 (latest available). Life expectancy, land area and urban share: 2024.
// CO2 per capita: 2022 (latest year published for this indicator, EN.GHG.CO2.PC.CE.AR5).
// pop10: population 2015-2024 in millions. gdp10: nominal GDP 2015-2024 in billions of US dollars.
// pop is the exact 2024 population; gdp is 2024 nominal GDP in billions of USD; gdppc is 2024 USD.
// land is km²; density (people per km²) is computed from pop and land in the app.
// World totals (2024): population 8,140.9 million, GDP $111,669 billion, life expectancy 73.5 years,
// urban population 57.6%, CO2 per capita 4.7 tonnes (2024).

export const WORLD = {
  pop: 8140897523,
  gdp: 111669.4,
  life: 73.5,
  urban: 57.6,
  co2: 4.7,
  year: 2024,
};

export const INDICATORS = [
  { key: 'pop', label: 'Population', unit: 'people', year: 2024, format: 'people' },
  { key: 'gdp', label: 'GDP (nominal)', unit: 'US$ billion', year: 2024, format: 'money' },
  { key: 'gdppc', label: 'GDP per capita', unit: 'US$', year: 2024, format: 'money' },
  { key: 'life', label: 'Life expectancy', unit: 'years', year: 2024, format: 'one' },
  { key: 'land', label: 'Land area', unit: 'km²', year: 2024, format: 'km2' },
  { key: 'density', label: 'Population density', unit: 'people per km²', year: 2024, format: 'one' },
  { key: 'co2', label: 'CO2 per capita', unit: 'tonnes', year: 2022, format: 'one' },
  { key: 'urban', label: 'Urban population', unit: '% of population', year: 2024, format: 'pct' },
];

export const COUNTRIES = [
  { iso: 'USA', name: 'United States', capital: 'Washington, D.C.', region: 'North America', pop: 340003797, gdp: 29298.0, gdppc: 86170, life: 78.9, land: 9147420, co2: 14.4, urban: 80.1, pop10: [321.8, 324.4, 326.6, 328.5, 330.2, 331.6, 332.1, 334.0, 336.8, 340.0], gdp10: [18295.0, 18804.9, 19612.1, 20656.5, 21540.0, 21375.3, 23725.6, 26054.6, 27811.5, 29298.0] },
  { iso: 'CHN', name: 'China', capital: 'Beijing', region: 'Asia', pop: 1408975000, gdp: 18729.7, gdppc: 13293, life: 78.0, land: 9388210, co2: 8.9, urban: 65.9, pop10: [1379.9, 1387.8, 1396.2, 1402.8, 1407.7, 1411.1, 1412.4, 1412.2, 1410.7, 1409.0], gdp10: [11280.8, 11456.0, 12537.6, 14147.8, 14560.2, 14996.4, 18201.7, 18316.8, 18270.4, 18729.7] },
  { iso: 'IND', name: 'India', capital: 'New Delhi', region: 'Asia', pop: 1450935791, gdp: 3760.8, gdppc: 2592, life: 72.2, land: 2973190, co2: 2.0, urban: 35.4, pop10: [1328.0, 1343.9, 1359.7, 1374.7, 1389.0, 1402.6, 1414.2, 1425.4, 1438.1, 1450.9], gdp10: [2103.6, 2294.8, 2651.5, 2702.9, 2835.6, 2674.9, 3167.3, 3249.9, 3500.9, 3760.8] },
  { iso: 'IDN', name: 'Indonesia', capital: 'Jakarta', region: 'Asia', pop: 283487931, gdp: 1396.3, gdppc: 4925, life: 71.3, land: 1892410, co2: 2.6, urban: 58.8, pop10: [261.8, 264.6, 267.3, 270.0, 272.5, 274.8, 276.8, 278.8, 281.2, 283.5], gdp10: [860.9, 931.9, 1015.6, 1042.3, 1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1396.3] },
  { iso: 'BRA', name: 'Brazil', capital: 'Brasília', region: 'South America', pop: 211998573, gdp: 2185.8, gdppc: 10311, life: 76.0, land: 8358140, co2: 2.3, urban: 87.9, pop10: [201.7, 203.2, 204.7, 206.1, 207.5, 208.7, 209.6, 210.3, 211.1, 212.0], gdp10: [1802.2, 1795.7, 2063.5, 1916.9, 1873.3, 1476.1, 1670.6, 1951.9, 2191.1, 2185.8] },
  { iso: 'NGA', name: 'Nigeria', capital: 'Abuja', region: 'Africa', pop: 232679478, gdp: 252.3, gdppc: 1084, life: 54.6, land: 910770, co2: 0.6, urban: 63.0, pop10: [190.7, 195.4, 200.3, 204.9, 209.5, 214.0, 218.5, 223.2, 227.9, 232.7], gdp10: [493.0, 404.6, 375.7, 421.7, 668.2, 598.6, 609.1, 647.0, 487.4, 252.3] },
  { iso: 'PAK', name: 'Pakistan', capital: 'Islamabad', region: 'Asia', pop: 251269164, gdp: 371.7, gdppc: 1479, life: 67.8, land: 770880, co2: 1.0, urban: 39.2, pop10: [217.3, 220.1, 223.3, 226.9, 230.8, 235.0, 239.5, 243.7, 247.5, 251.3], gdp10: [300.0, 313.6, 339.2, 356.1, 320.9, 300.4, 348.5, 374.9, 336.7, 371.7] },
  { iso: 'RUS', name: 'Russia', capital: 'Moscow', region: 'Europe', pop: 143669648, gdp: 2186.5, gdppc: 14962, life: 73.4, land: 16376870, co2: 13.1, urban: 75.1, pop10: [144.6, 145.0, 145.3, 145.4, 145.5, 145.2, 144.7, 144.2, 143.8, 143.7], gdp10: [1363.5, 1276.8, 1574.2, 1657.3, 1693.1, 1493.1, 1829.2, 2292.5, 2046.3, 2186.5] },
  { iso: 'MEX', name: 'Mexico', capital: 'Mexico City', region: 'North America', pop: 130861007, gdp: 1830.5, gdppc: 13988, life: 75.3, land: 1943950, co2: 3.5, urban: 79.8, pop10: [121.1, 122.3, 123.4, 124.6, 125.8, 126.8, 127.6, 128.6, 129.7, 130.9], gdp10: [1213.3, 1112.2, 1190.7, 1256.3, 1304.1, 1121.1, 1316.6, 1466.9, 1794.4, 1830.5] },
  { iso: 'JPN', name: 'Japan', capital: 'Tokyo', region: 'Asia', pop: 123975371, gdp: 4190.0, gdppc: 33797, life: 84.0, land: 364500, co2: 8.4, urban: 92.2, pop10: [127.1, 127.1, 127.0, 126.8, 126.6, 126.3, 125.7, 125.1, 124.5, 124.0], gdp10: [4534.4, 5110.4, 5038.2, 5154.3, 5245.8, 5189.2, 5225.9, 4448.0, 4384.9, 4190.0] },
  { iso: 'DEU', name: 'Germany', capital: 'Berlin', region: 'Europe', pop: 83516593, gdp: 4685.6, gdppc: 56104, life: 80.8, land: 349430, co2: 7.9, urban: 82.0, pop10: [81.7, 82.3, 82.7, 82.9, 83.1, 83.2, 83.2, 83.2, 83.3, 83.5], gdp10: [3425.1, 3536.8, 3765.4, 4055.4, 3959.9, 3941.4, 4355.3, 4201.0, 4562.2, 4685.6] },
  { iso: 'ETH', name: 'Ethiopia', capital: 'Addis Ababa', region: 'Africa', pop: 132059767, gdp: 149.7, gdppc: 1134, life: 67.6, land: 1122135, co2: 0.2, urban: 23.6, pop10: [103.9, 106.7, 109.7, 112.7, 115.7, 118.9, 122.1, 125.4, 128.7, 132.1], gdp10: [62.1, 68.5, 76.4, 83.3, 91.8, 98.7, 109.1, 123.1, 135.9, 149.7] },
  { iso: 'EGY', name: 'Egypt', capital: 'Cairo', region: 'Africa', pop: 116538258, gdp: 389.1, gdppc: 3338, life: 71.8, land: 995450, co2: 2.3, urban: 42.8, pop10: [99.6, 101.6, 103.7, 105.7, 107.6, 109.3, 111.0, 112.6, 114.5, 116.5], gdp10: [329.4, 332.4, 248.4, 262.6, 318.7, 383.8, 424.7, 476.7, 395.9, 389.1] },
  { iso: 'VNM', name: 'Vietnam', capital: 'Hanoi', region: 'Asia', pop: 100987686, gdp: 476.3, gdppc: 4717, life: 74.7, land: 313429, co2: 3.5, urban: 38.5, pop10: [92.8, 94.0, 95.2, 96.2, 97.2, 98.1, 98.9, 99.7, 100.4, 101.0], gdp10: [239.3, 257.1, 281.4, 310.1, 334.4, 346.6, 366.5, 413.4, 433.8, 476.3] },
  { iso: 'TUR', name: 'Türkiye', capital: 'Ankara', region: 'Europe', pop: 85518661, gdp: 1359.1, gdppc: 15893, life: 77.4, land: 769630, co2: 5.2, urban: 89.3, pop10: [78.2, 79.3, 80.3, 81.4, 82.6, 83.4, 84.1, 85.0, 85.3, 85.5], gdp10: [865.5, 870.8, 863.9, 788.4, 775.9, 733.6, 839.9, 926.1, 1141.2, 1359.1] },
  { iso: 'IRN', name: 'Iran', capital: 'Tehran', region: 'Asia', pop: 91567738, gdp: 475.3, gdppc: 5190, life: 77.9, land: 1622500, co2: 8.9, urban: 77.0, pop10: [82.6, 83.8, 85.0, 86.1, 87.1, 87.7, 88.5, 89.5, 90.6, 91.6], gdp10: [409.2, 478.6, 510.2, 411.9, 348.0, 280.9, 407.4, 422.7, 457.5, 475.3] },
  { iso: 'THA', name: 'Thailand', capital: 'Bangkok', region: 'Asia', pop: 71668011, gdp: 529.4, gdppc: 7387, life: 76.6, land: 510890, co2: 4.0, urban: 61.9, pop10: [70.5, 70.9, 71.2, 71.4, 71.5, 71.6, 71.7, 71.7, 71.7, 71.7], gdp10: [401.3, 413.4, 456.4, 506.8, 544.0, 500.3, 506.0, 495.7, 517.0, 529.4] },
  { iso: 'GBR', name: 'United Kingdom', capital: 'London', region: 'Europe', pop: 69281000, gdp: 3695.5, gdppc: 53341, life: 81.4, land: 241930, co2: 4.8, urban: 83.2, pop10: [65.1, 65.6, 66.0, 66.3, 66.6, 66.7, 67.0, 67.6, 68.5, 69.3], gdp10: [2945.6, 2706.8, 2699.1, 2897.0, 2875.7, 2724.0, 3194.6, 3181.2, 3420.8, 3695.5] },
  { iso: 'FRA', name: 'France', capital: 'Paris', region: 'Europe', pop: 68551653, gdp: 3160.4, gdppc: 46103, life: 83.0, land: 538950, co2: 4.5, urban: 78.8, pop10: [66.5, 66.7, 66.9, 67.2, 67.4, 67.6, 67.8, 68.2, 68.4, 68.6], gdp10: [2442.5, 2470.4, 2588.9, 2781.6, 2722.8, 2647.9, 2966.4, 2794.8, 3056.3, 3160.4] },
  { iso: 'ITA', name: 'Italy', capital: 'Rome', region: 'Europe', pop: 58952704, gdp: 2383.4, gdppc: 40430, life: 84.0, land: 295720, co2: 5.6, urban: 69.6, pop10: [60.2, 60.1, 60.0, 59.9, 59.7, 59.4, 59.1, 59.0, 59.0, 59.0], gdp10: [1845.4, 1887.1, 1970.7, 2099.4, 2019.6, 1907.5, 2179.2, 2104.1, 2316.9, 2383.4] },
  { iso: 'ZAF', name: 'South Africa', capital: 'Pretoria', region: 'Africa', pop: 64007187, gdp: 401.1, gdppc: 6267, life: 66.3, land: 1213090, co2: 6.9, urban: 63.7, pop10: [56.7, 57.3, 57.6, 58.6, 59.6, 60.6, 61.5, 62.4, 63.2, 64.0], gdp10: [346.7, 323.6, 381.4, 405.3, 389.3, 338.0, 420.0, 407.6, 381.4, 401.1] },
  { iso: 'KOR', name: 'South Korea', capital: 'Seoul', region: 'Asia', pop: 51751065, gdp: 1875.4, gdppc: 36239, life: 83.6, land: 97600, co2: 11.9, urban: 81.2, pop10: [51.0, 51.2, 51.4, 51.6, 51.8, 51.8, 51.8, 51.7, 51.7, 51.8], gdp10: [1539.2, 1579.2, 1710.2, 1824.3, 1751.0, 1744.1, 1942.3, 1799.4, 1844.8, 1875.4] },
  { iso: 'ESP', name: 'Spain', capital: 'Madrid', region: 'Europe', pop: 48848840, gdp: 1725.7, gdppc: 35327, life: 83.9, land: 499686, co2: 5.0, urban: 80.3, pop10: [46.4, 46.5, 46.6, 46.8, 47.1, 47.4, 47.4, 47.8, 48.4, 48.8], gdp10: [1206.2, 1243.0, 1321.8, 1431.6, 1403.5, 1289.8, 1461.2, 1448.9, 1619.5, 1725.7] },
  { iso: 'POL', name: 'Poland', capital: 'Warsaw', region: 'Europe', pop: 36559233, gdp: 917.8, gdppc: 25104, life: 78.4, land: 306070, co2: 8.4, urban: 60.0, pop10: [38.0, 38.0, 38.0, 38.0, 38.0, 37.5, 37.0, 36.8, 36.7, 36.6], gdp10: [480.1, 473.3, 528.4, 594.6, 602.7, 605.9, 689.2, 695.6, 812.5, 917.8] },
  { iso: 'CAN', name: 'Canada', capital: 'Ottawa', region: 'North America', pop: 41262329, gdp: 2270.1, gdppc: 55016, life: 82.1, land: 8788700, co2: 14.8, urban: 82.7, pop10: [35.7, 36.1, 36.5, 37.1, 37.6, 38.0, 38.2, 39.0, 40.0, 41.3], gdp10: [1556.5, 1528.0, 1649.3, 1725.3, 1743.7, 1655.7, 2022.4, 2200.6, 2196.6, 2270.1] },
  { iso: 'AUS', name: 'Australia', capital: 'Canberra', region: 'Oceania', pop: 27194286, gdp: 1757.0, gdppc: 64610, life: 83.1, land: 7688287, co2: 14.5, urban: 87.6, pop10: [23.8, 24.2, 24.6, 25.0, 25.3, 25.6, 25.7, 26.0, 26.7, 27.2], gdp10: [1356.8, 1211.6, 1330.9, 1433.1, 1398.3, 1333.3, 1560.6, 1695.6, 1734.5, 1757.0] },
  { iso: 'ARG', name: 'Argentina', capital: 'Buenos Aires', region: 'South America', pop: 45696159, gdp: 638.4, gdppc: 13970, life: 77.5, land: 2736690, co2: 4.3, urban: 92.3, pop10: [43.5, 43.9, 44.3, 44.7, 45.0, 45.2, 45.3, 45.4, 45.5, 45.7], gdp10: [594.7, 557.5, 643.6, 524.8, 447.8, 385.7, 486.6, 634.0, 649.5, 638.4] },
  { iso: 'KEN', name: 'Kenya', capital: 'Nairobi', region: 'Africa', pop: 56432944, gdp: 120.4, gdppc: 2133, life: 63.8, land: 580880, co2: 0.4, urban: 31.9, pop10: [47.1, 48.1, 49.2, 50.2, 51.2, 52.2, 53.2, 54.3, 55.3, 56.4], gdp10: [70.1, 74.8, 82.0, 92.2, 100.4, 100.7, 109.7, 114.4, 107.5, 120.4] },
  { iso: 'NLD', name: 'Netherlands', capital: 'Amsterdam', region: 'Europe', pop: 17993485, gdp: 1213.9, gdppc: 67465, life: 82.0, land: 33670, co2: 7.5, urban: 95.6, pop10: [16.9, 17.0, 17.1, 17.2, 17.3, 17.4, 17.5, 17.7, 17.9, 18.0], gdp10: [775.7, 797.2, 848.2, 929.7, 928.9, 932.6, 1054.5, 1046.5, 1135.5, 1213.9] },
  { iso: 'SWE', name: 'Sweden', capital: 'Stockholm', region: 'Europe', pop: 10569709, gdp: 604.8, gdppc: 57223, life: 84.1, land: 407270, co2: 3.6, urban: 88.9, pop10: [9.8, 9.9, 10.1, 10.2, 10.3, 10.4, 10.4, 10.5, 10.5, 10.6], gdp10: [501.6, 513.1, 535.2, 549.6, 530.9, 544.3, 631.7, 575.1, 579.0, 604.8] },
];

// Population density, people per km² of land area, derived from the 2024 figures above.
export function densityOf(c) {
  return c.pop / c.land;
}

export function valueOf(c, key) {
  if (key === 'density') return densityOf(c);
  return c[key];
}

export function findCountry(iso) {
  return COUNTRIES.find((c) => c.iso === iso.toUpperCase());
}

export function topBy(key, n) {
  return [...COUNTRIES].sort((a, b) => valueOf(b, key) - valueOf(a, key)).slice(0, n);
}
