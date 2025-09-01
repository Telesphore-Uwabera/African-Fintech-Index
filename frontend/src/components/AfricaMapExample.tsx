import React, { useState, useEffect } from 'react';
import { AfricaMapComplete } from './AfricaMapComplete';
import type { CountryData } from '../types';
import { getLocalShapefilePath } from '../utils/shapefileProcessor';

// Component will fetch data from API instead of using hardcoded data
export const AfricaMapExample: React.FC = () => {
  const [countryData, setCountryData] = useState<CountryData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || '/api';
        const response = await fetch(`${apiUrl}/country-data`);
        if (response.ok) {
          const data = await response.json();
          setCountryData(data);
        } else {
          throw new Error(`HTTP ${response.status}`);
        }
      } catch (error) {
        console.error('Failed to fetch country data:', error);
        setError('Failed to load country data');
        setCountryData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading map data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center text-red-600">
          <p>Error: {error}</p>
          <p className="text-sm mt-2">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  if (countryData.length === 0) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center text-gray-600">
          <p>No country data available</p>
          <p className="text-sm mt-2">Please add data through the Data Management page</p>
        </div>
      </div>
    );
  }

  const [hoveredCountry, setHoveredCountry] = useState<CountryData | null>(null);
  const [useShapefile, setUseShapefile] = useState(true); // Default to true since we have the shapefile

  const shapefilePath = getLocalShapefilePath();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Africa Fintech Index Map
          </h1>
          <p className="text-gray-600">
            Interactive map showing fintech development across African countries
          </p>
        </div>

        {/* Controls */}
        <div className="mb-6 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={useShapefile}
                onChange={(e) => setUseShapefile(e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">
                Use Shapefile Data
              </span>
            </label>
            
            {useShapefile && (
              <div className="text-sm text-gray-600">
                Shapefile: <code className="bg-gray-100 px-2 py-1 rounded">src/data/ne_110m_admin_0_countries.shp</code>
              </div>
            )}
          </div>
          
          <div className="mt-3 text-sm text-gray-600">
            <p>
              <strong>Status:</strong> Shapefile data is available in <code className="bg-gray-100 px-1 rounded">src/data/</code> directory. 
              The map is currently using simplified geometry data as a fallback since the shapefile parsing library isn't installed.
            </p>
          </div>
        </div>

        {/* Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-96">
              <AfricaMapComplete
                data={countryData}
                onCountryHover={setHoveredCountry}
                hoveredCountry={hoveredCountry}
                shapefilePath={useShapefile ? shapefilePath : undefined}
                width={800}
                height={400}
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Selected Country Info */}
            {hoveredCountry && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  {hoveredCountry.name}
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fintech Index Score:</span>
                    <span className="font-semibold text-blue-600">
                      {hoveredCountry.finalScore.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Population:</span>
                    <span className="font-semibold">
                      {hoveredCountry.population?.toLocaleString() || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">GDP:</span>
                    <span className="font-semibold">
                      ${hoveredCountry.gdp?.toLocaleString() || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fintech Companies:</span>
                    <span className="font-semibold">
                      {hoveredCountry.fintechCompanies || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Data Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Data Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Countries:</span>
                  <span className="font-semibold">{countryData.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Score:</span>
                  <span className="font-semibold">
                    {(countryData.reduce((sum, c) => sum + c.finalScore, 0) / countryData.length).toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Top Performer:</span>
                  <span className="font-semibold">
                    {countryData.reduce((max, c) => c.finalScore > max.finalScore ? c : max).name}
                  </span>
                </div>
              </div>
            </div>

            {/* Setup Instructions */}
            <div className="bg-blue-50 rounded-xl border border-blue-200 p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-3">Next Steps</h3>
              <div className="text-sm text-blue-800 space-y-2">
                <p>✅ Shapefile files are in place</p>
                <p>🔄 Currently using simplified data</p>
                <p>📦 To use actual shapefile parsing:</p>
                <code className="block bg-blue-100 px-2 py-1 rounded text-xs">
                  npm install shapefile d3-geo d3-projection
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 