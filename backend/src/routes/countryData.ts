import express, { Request, Response } from 'express';
import CountryData, { ICountryData } from '../models/CountryData';
import { authMiddleware } from '../middleware/auth';
import { requireRole, requireAnyRole } from '../middleware/role';
import { sendEmail, sendPhoneNotification } from '../utils/notifications';

// AuthRequest interface for req.user
interface AuthRequest extends Request {
  user?: any;
}

const router = express.Router();

import { ADMIN_CONTACT } from '../config/adminContact';

// GET /api/country-data - Get all country data with optional filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const { year, country, limit, sort } = req.query;
    
    let query: any = {};
    
    // Filter by year if provided
    if (year) {
      const yearNum = parseInt(year as string);
      if (isNaN(yearNum)) {
        return res.status(400).json({ error: 'Invalid year parameter' });
      }
      query.year = yearNum;
    }
    
    // Filter by country if provided
    if (country) {
      query.$or = [
        { name: { $regex: country as string, $options: 'i' } },
        { id: { $regex: country as string, $options: 'i' } }
      ];
    }
    
    let sortOption: any = { year: -1, name: 1 };
    if (sort === 'score') {
      sortOption = { finalScore: -1, year: -1 };
    } else if (sort === 'name') {
      sortOption = { name: 1, year: -1 };
    }
    
    const limitNum = limit ? parseInt(limit as string) : 1000;
    
    // Projection to reduce payload size
    const projection = {
      _id: 1,
      id: 1,
      name: 1,
      year: 1,
      finalScore: 1,
      literacyRate: 1,
      digitalInfrastructure: 1,
      investment: 1,
      population: 1,
      gdp: 1,
    };
    
    // Increased timeout for slower networks/backends
    const TIMEOUT_MS = 25000;
    const data = await Promise.race([
      CountryData.find(query)
        .select('id name year finalScore literacyRate digitalInfrastructure investment population gdp')
        .sort(sortOption)
        .limit(limitNum)
        .lean(),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Query timeout')), TIMEOUT_MS)
      )
    ]);
    
    res.json(data);
  } catch (err) {
    console.error('Error fetching country data:', err);
    if (err instanceof Error && err.message === 'Query timeout') {
      res.status(408).json({ error: 'Request timeout - please try again' });
    } else {
      res.status(500).json({ error: 'Failed to fetch country data' });
    }
  }
});

// GET /api/country-data/stats - Get statistics about the data
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const stats = await CountryData.aggregate([
      {
        $group: {
          _id: null,
          totalRecords: { $sum: 1 },
          uniqueCountries: { $addToSet: '$id' },
          years: { $addToSet: '$year' },
          averageScore: { $avg: '$finalScore' },
          minScore: { $min: '$finalScore' },
          maxScore: { $max: '$finalScore' }
        }
      },
      {
        $project: {
          _id: 0,
          totalRecords: 1,
          uniqueCountries: { $size: '$uniqueCountries' },
          years: { $sortArray: { input: '$years', sortBy: -1 } },
          averageScore: { $round: ['$averageScore', 2] },
          minScore: 1,
          maxScore: 1
        }
      }
    ]);
    
    res.json(stats[0] || {});
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// GET /api/country-data/years - Get all available years
router.get('/years', async (req: Request, res: Response) => {
  try {
    const years = await CountryData.distinct('year');
    res.json(years.sort((a, b) => b - a)); // Sort descending
  } catch (err) {
    console.error('Error fetching years:', err);
    res.status(500).json({ error: 'Failed to fetch years' });
  }
});

// GET /api/country-data/countries - Get all available countries
router.get('/countries', async (req: Request, res: Response) => {
  try {
    const countries = await CountryData.distinct('name', { name: { $exists: true, $ne: '' } });
    res.json(countries.sort());
  } catch (err) {
    console.error('Error fetching countries:', err);
    res.status(500).json({ error: 'Failed to fetch countries' });
  }
});

// DELETE /api/country-data/delete-by-year/:year - Delete all data for a specific year (admin and editor)
router.delete('/delete-by-year/:year', authMiddleware, requireAnyRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { year } = req.params;
    const yearNum = parseInt(year);
    
    const result = await CountryData.deleteMany({ year: yearNum });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'No data found for the specified year' });
    }
    
    res.json({ 
      message: `Deleted ${result.deletedCount} records for year ${yearNum}`,
      deletedCount: result.deletedCount
    });
  } catch (err) {
    console.error('Error deleting data by year:', err);
    res.status(500).json({ error: 'Failed to delete data by year' });
  }
});

// DELETE /api/country-data/delete-by-country/:country - Delete all data for a specific country (admin and editor)
router.delete('/delete-by-country/:country', authMiddleware, requireAnyRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { country } = req.params;
    
    const result = await CountryData.deleteMany({
      $or: [
        { name: { $regex: country, $options: 'i' } },
        { id: { $regex: country, $options: 'i' } }
      ]
    });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'No data found for the specified country' });
    }
    
    res.json({ 
      message: `Deleted ${result.deletedCount} records for country ${country}`,
      deletedCount: result.deletedCount
    });
  } catch (err) {
    console.error('Error deleting data by country:', err);
    res.status(500).json({ error: 'Failed to delete data by country' });
  }
});

// DELETE /api/country-data/delete-selective - Delete multiple records by IDs (admin and editor)
router.delete('/delete-selective', authMiddleware, requireAnyRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { ids } = req.body;
    
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'IDs array is required' });
    }
    
    const result = await CountryData.deleteMany({ _id: { $in: ids } });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'No records found with the specified IDs' });
    }
    
    res.json({ 
      message: `Deleted ${result.deletedCount} records`,
      deletedCount: result.deletedCount
    });
  } catch (err) {
    console.error('Error deleting selective data:', err);
    res.status(500).json({ error: 'Failed to delete selective data' });
  }
});

// DELETE /api/country-data/delete-all - Delete all country data (admin and editor)
router.delete('/delete-all', authMiddleware, requireAnyRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const result = await CountryData.deleteMany({});
    
    res.json({ 
      message: `Deleted all country data (${result.deletedCount} records)`,
      deletedCount: result.deletedCount
    });
  } catch (err) {
    console.error('Error deleting all country data:', err);
    res.status(500).json({ error: 'Failed to delete all country data' });
  }
});

// POST /api/country-data/bulk - Add multiple country data records (admin and editor)
router.post('/bulk', authMiddleware, requireAnyRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { data } = req.body;
    
    if (!Array.isArray(data) || data.length === 0) {
      return res.status(400).json({ error: 'Data array is required' });
    }
    
    // Use bulkWrite with upsert to handle duplicates
    const operations = data.map((item: any) => ({
      updateOne: {
        filter: { id: item.id, year: item.year },
        update: { $set: item },
        upsert: true
      }
    }));
    
    const result = await CountryData.bulkWrite(operations);
    
    res.status(201).json({
      message: `Successfully processed ${data.length} records. Inserted: ${result.upsertedCount}, Updated: ${result.modifiedCount}`,
      count: data.length,
      insertedCount: result.upsertedCount,
      modifiedCount: result.modifiedCount,
      matchedCount: result.matchedCount
    });
  } catch (err) {
    console.error('Error adding bulk country data:', err);
    res.status(400).json({ 
      error: 'Failed to add bulk country data',
      details: err instanceof Error ? err.message : 'Unknown error'
    });
  }
});

// PUT /api/country-data/:id/:year - Update specific country data (admin/editor only)
router.put('/:id/:year', requireRole('admin'), async (req: AuthRequest, res: Response) => {
  try {
    const { id, year } = req.params;
    const yearNum = parseInt(year);
    
    const countryData = await CountryData.findOneAndUpdate(
      { id, year: yearNum },
      { 
        ...req.body,
        updatedBy: req.user?.email || 'admin'
      },
      { new: true, runValidators: true }
    );
    
    if (!countryData) {
      return res.status(404).json({ error: 'Country data not found' });
    }
    
    res.json(countryData);
  } catch (err) {
    console.error('Error updating country data:', err);
    res.status(400).json({ error: 'Failed to update country data' });
  }
});

// DELETE /api/country-data/:id/:year - Delete specific country data (admin and editor)
router.delete('/:id/:year', authMiddleware, requireAnyRole(['admin', 'editor']), async (req: AuthRequest, res: Response) => {
  try {
    const { id, year } = req.params;
    const yearNum = parseInt(year);
    
    const countryData = await CountryData.findOneAndDelete({ id, year: yearNum });
    
    if (!countryData) {
      return res.status(404).json({ error: 'Country data not found' });
    }
    
    res.json({ message: 'Country data deleted successfully', deletedData: countryData });
  } catch (err) {
    console.error('Error deleting country data:', err);
    res.status(500).json({ error: 'Failed to delete country data' });
  }
});

export default router; 