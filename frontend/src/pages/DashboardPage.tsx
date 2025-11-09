import React from 'react';
import { Helmet } from 'react-helmet-async';
import Dashboard from '../components/Dashboard';

const siteUrl = 'https://africanfintechindex.netlify.app';

const datasetSchema = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: 'African Fintech Index',
  description: 'Comprehensive dataset tracking fintech readiness, innovation, and startup activity across African countries.',
  url: `${siteUrl}/`,
  creator: {
    '@type': 'Organization',
    name: 'African Fintech Index Research Partnership',
  },
  license: 'https://creativecommons.org/licenses/by/4.0/',
  keywords: ['fintech', 'Africa', 'digital finance', 'startup ecosystem', 'financial inclusion'],
  distribution: {
    '@type': 'DataDownload',
    encodingFormat: 'application/json',
    contentUrl: `${siteUrl}/api/country-data`,
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How often is the African Fintech Index updated?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The index ingests new startup submissions and market data on a rolling basis, with quarterly refreshes highlighting verified funding events, regulatory changes, and ecosystem milestones.',
      },
    },
    {
      '@type': 'Question',
      name: "Which indicators influence a country's fintech readiness score?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Scores combine metrics such as mobile money adoption, venture capital inflows, broadband availability, talent depth, and policy maturity, complemented by expert assessments from academic partners.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I contribute new data or request analytical support?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Authorized users can upload authenticated datasets through the data workspace or contact the research team for bespoke insights, dashboards, and capacity-building workshops.',
      },
    },
  ],
};

const DashboardPage: React.FC<{ selectedYear: number; onYearChange: (year: number) => void; availableYears: number[] }> = ({ selectedYear, onYearChange, availableYears }) => (
  <>
    <Helmet>
      <title>African Fintech Index | Live Dashboard & Country Rankings</title>
      <meta
        name="description"
        content="Explore real-time African fintech insights with interactive maps, verified startup data, and country-by-country rankings across innovation, regulation, and investment metrics."
      />
      <meta
        name="keywords"
        content="African fintech index dashboard, Africa fintech map, fintech rankings Africa, digital finance insights"
      />
      <link rel="canonical" href={`${siteUrl}/`} />
      <meta property="og:title" content="African Fintech Index | Live Dashboard" />
      <meta
        property="og:description"
        content="Track African fintech performance with dynamic analytics, interactive geography, and verified startup statistics."
      />
      <meta property="og:url" content={`${siteUrl}/`} />
      <meta property="og:type" content="website" />
      <meta name="twitter:title" content="African Fintech Index | Live Dashboard" />
      <meta
        name="twitter:description"
        content="Monitor fintech innovation across Africa with interactive charts, startup benchmarks, and research-backed insights."
      />
      <script type="application/ld+json">{JSON.stringify(datasetSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </Helmet>
    <Dashboard selectedYear={selectedYear} onYearChange={onYearChange} availableYears={availableYears} />
  </>
);

export default DashboardPage; 