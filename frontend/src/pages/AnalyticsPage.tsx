import React from 'react';
import { Helmet } from 'react-helmet-async';
import { InteractiveChart } from '../components/InteractiveChart';
import { useEffect, useState } from 'react';

const siteUrl = 'https://africanfintechindex.netlify.app/analytics';

const AnalyticsPage: React.FC<{ selectedYear: number; onYearChange: (year: number) => void; availableYears: number[] }> = ({ selectedYear, onYearChange, availableYears }) => {
  const [countryData, setCountryData] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  
  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || '/api';
    fetch(`${apiUrl}/country-data`)
      .then(res => res.json())
      .then(data => setCountryData(data))
      .catch(() => setCountryData([]));
  }, []);
  
  const currentData = countryData.filter((country: any) => country.year === selectedYear);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col">
      <Helmet>
        <title>Fintech Analytics | African Fintech Index Interactive Insights</title>
        <meta
          name="description"
          content="Drill into African fintech data with interactive analytics, year-over-year comparisons, sector performance metrics, and startup growth trends."
        />
        <meta
          name="keywords"
          content="African fintech analytics, fintech data visualization Africa, startup trends Africa, digital finance statistics"
        />
        <link rel="canonical" href={siteUrl} />
        <meta property="og:title" content="Fintech Analytics | African Fintech Index" />
        <meta
          property="og:description"
          content="Visualize African fintech performance with customizable charts tracking innovation, investment, and inclusion indicators."
        />
        <meta property="og:url" content={siteUrl} />
        <meta name="twitter:title" content="Fintech Analytics | African Fintech Index" />
        <meta
          name="twitter:description"
          content="Explore interactive analytics on Africa's fintech ecosystem, including startup momentum and policy readiness indices."
        />
      </Helmet>
      <main className="flex-1 px-1 py-6 sm:py-10 space-y-6 sm:space-y-10 w-full">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Analytics</h1>
        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-4">
          <label className="font-medium text-base sm:text-lg">Year:</label>
          <select
            value={selectedYear}
            onChange={e => onYearChange(Number(e.target.value))}
            className="border rounded px-2 py-1 sm:px-3 sm:py-2 text-base sm:text-lg"
          >
            {availableYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <InteractiveChart
          data={currentData}
          allYearsData={countryData}
          selectedYear={selectedYear}
          selectedCountry={selectedCountry}
          onCountrySelect={setSelectedCountry}
        />
      </main>
    </div>
  );
};

export default AnalyticsPage; 