import React from 'react';
import { Helmet } from 'react-helmet-async';
import { FintechStartups } from '../components/FintechStartups';

const siteUrl = 'https://africanfintechindex.netlify.app/startups';

const StartupsPage: React.FC<{ 
  selectedYear: number; 
  onYearChange: (year: number) => void; 
  availableYears: number[];
  currentUser?: any;
}> = ({ selectedYear, onYearChange, availableYears, currentUser }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col">
      <Helmet>
        <title>Fintech Startup Directory | African Fintech Index</title>
        <meta
          name="description"
          content="Browse verified African fintech startups with filters for country, sector, and funding stage. Submit updates to keep the directory accurate and comprehensive."
        />
        <meta
          name="keywords"
          content="African fintech startups, fintech directory Africa, digital finance companies, fintech ecosystem Africa"
        />
        <link rel="canonical" href={siteUrl} />
        <meta property="og:title" content="Fintech Startup Directory | African Fintech Index" />
        <meta
          property="og:description"
          content="Discover fintech innovators across Africa, including payments, lending, insuretech, blockchain, and financial inclusion solutions."
        />
        <meta property="og:url" content={siteUrl} />
        <meta name="twitter:title" content="Fintech Startup Directory | African Fintech Index" />
        <meta
          name="twitter:description"
          content="Explore and contribute to the African fintech startup directory to highlight emerging technology leaders and innovation hubs."
        />
      </Helmet>
      <main className="flex-1 px-2 sm:px-4 py-6 sm:py-10 space-y-6 sm:space-y-10 w-full">
        <header className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold">Fintech Startups</h1>
          <p className="text-gray-700 max-w-3xl text-sm sm:text-base">
            The African Fintech Index directory showcases verified startups delivering digital payments, lending, insuretech, regtech, and embedded finance solutions across the continent. Filter by year to track ecosystem momentum and submit new companies to keep the dataset current.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
            <label className="font-medium text-base sm:text-lg" htmlFor="startup-year-select">Year:</label>
            <select
              id="startup-year-select"
              value={selectedYear}
              onChange={e => onYearChange(Number(e.target.value))}
              className="border rounded px-2 py-1 sm:px-3 sm:py-2 text-base sm:text-lg"
            >
              {availableYears.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </header>
        <section className="w-full max-w-full min-w-0 overflow-hidden" id="startups-directory" aria-label="African fintech startups directory">
          <FintechStartups currentUser={currentUser} selectedYear={selectedYear} />
        </section>
      </main>
    </div>
  );
};

export default StartupsPage; 