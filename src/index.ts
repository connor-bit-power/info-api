import express, { Express, Request, Response } from 'express';
import cors from 'cors';

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    message: 'Info API is running!'
  });
});

// Polymarket markets endpoint - List all markets with comprehensive filtering
app.get('/api/markets', async (req: Request, res: Response) => {
  try {
    const { 
      limit = 10, 
      offset = 0, 
      closed = false,
      order,
      ascending,
      tag_id,
      related_tags,
      exclude_tag_id
    } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      limit: String(limit),
      offset: String(offset),
      closed: String(closed)
    });

    // Add optional parameters
    if (order) params.append('order', String(order));
    if (ascending !== undefined) params.append('ascending', String(ascending));
    if (tag_id) params.append('tag_id', String(tag_id));
    if (related_tags !== undefined) params.append('related_tags', String(related_tags));
    if (exclude_tag_id) params.append('exclude_tag_id', String(exclude_tag_id));

    const response = await fetch(`https://gamma-api.polymarket.com/markets?${params}`);
    
    if (!response.ok) {
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket markets:', error);
    res.status(500).json({
      error: 'Failed to fetch markets',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket market by slug endpoint - Get market by slug (RECOMMENDED)
app.get('/api/markets/slug/:slug', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const { include_tag = false } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      include_tag: String(include_tag)
    });

    const response = await fetch(`https://gamma-api.polymarket.com/markets/slug/${slug}?${params}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Market not found',
          message: `No market found with slug: ${slug}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket market by slug:', error);
    res.status(500).json({
      error: 'Failed to fetch market',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket market by ID endpoint - Get detailed info for a specific market
app.get('/api/markets/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { include_tag = false } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      include_tag: String(include_tag)
    });

    const response = await fetch(`https://gamma-api.polymarket.com/markets/${id}?${params}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Market not found',
          message: `No market found with ID: ${id}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket market by ID:', error);
    res.status(500).json({
      error: 'Failed to fetch market',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket events endpoint - List all events (RECOMMENDED for fetching markets)
app.get('/api/events', async (req: Request, res: Response) => {
  try {
    const { 
      limit = 10, 
      offset = 0, 
      closed = false,
      order = 'id',
      ascending = false,
      tag_id,
      related_tags,
      exclude_tag_id
    } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      limit: String(limit),
      offset: String(offset),
      closed: String(closed),
      order: String(order),
      ascending: String(ascending)
    });

    // Add optional parameters
    if (tag_id) params.append('tag_id', String(tag_id));
    if (related_tags !== undefined) params.append('related_tags', String(related_tags));
    if (exclude_tag_id) params.append('exclude_tag_id', String(exclude_tag_id));

    const response = await fetch(`https://gamma-api.polymarket.com/events?${params}`);
    
    if (!response.ok) {
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket events:', error);
    res.status(500).json({
      error: 'Failed to fetch events',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket event by slug endpoint - Get event by slug (RECOMMENDED)
app.get('/api/events/slug/:slug', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;

    const response = await fetch(`https://gamma-api.polymarket.com/events/slug/${slug}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Event not found',
          message: `No event found with slug: ${slug}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket event by slug:', error);
    res.status(500).json({
      error: 'Failed to fetch event',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket event by ID endpoint - Get detailed info for a specific event
app.get('/api/events/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const response = await fetch(`https://gamma-api.polymarket.com/events/${id}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Event not found',
          message: `No event found with ID: ${id}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket event by ID:', error);
    res.status(500).json({
      error: 'Failed to fetch event',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket sports metadata endpoint - Get sports configuration and metadata
app.get('/api/sports', async (req: Request, res: Response) => {
  try {
    const response = await fetch(`https://gamma-api.polymarket.com/sports`);
    
    if (!response.ok) {
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket sports metadata:', error);
    res.status(500).json({
      error: 'Failed to fetch sports metadata',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket teams endpoint - List sports teams
app.get('/api/teams', async (req: Request, res: Response) => {
  try {
    const { 
      limit, 
      offset, 
      order,
      ascending,
      league,
      name,
      abbreviation
    } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams();

    if (limit) params.append('limit', String(limit));
    if (offset) params.append('offset', String(offset));
    if (order) params.append('order', String(order));
    if (ascending !== undefined) params.append('ascending', String(ascending));
    
    // Handle array parameters
    if (league) {
      const leagues = Array.isArray(league) ? league : [league];
      leagues.forEach(l => params.append('league', String(l)));
    }
    if (name) {
      const names = Array.isArray(name) ? name : [name];
      names.forEach(n => params.append('name', String(n)));
    }
    if (abbreviation) {
      const abbrevs = Array.isArray(abbreviation) ? abbreviation : [abbreviation];
      abbrevs.forEach(a => params.append('abbreviation', String(a)));
    }

    const response = await fetch(`https://gamma-api.polymarket.com/teams?${params}`);
    
    if (!response.ok) {
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket teams:', error);
    res.status(500).json({
      error: 'Failed to fetch teams',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket public search endpoint - Search markets, events, and profiles
app.get('/api/search', async (req: Request, res: Response) => {
  try {
    const { 
      q,
      cache,
      events_status,
      limit_per_type,
      page,
      events_tag,
      keep_closed_markets,
      sort,
      ascending,
      search_tags = true,
      search_profiles = false,
      recurrence,
      exclude_tag_id,
      optimized
    } = req.query;

    // Validate required parameter
    if (!q) {
      return res.status(400).json({
        error: 'Missing required parameter',
        message: 'Query parameter "q" is required for search'
      });
    }
    
    // Build query parameters
    const params = new URLSearchParams({
      q: String(q),
      search_tags: String(search_tags),
      search_profiles: String(search_profiles)
    });

    // Add optional parameters
    if (cache !== undefined) params.append('cache', String(cache));
    if (events_status) params.append('events_status', String(events_status));
    if (limit_per_type) params.append('limit_per_type', String(limit_per_type));
    if (page) params.append('page', String(page));
    if (keep_closed_markets) params.append('keep_closed_markets', String(keep_closed_markets));
    if (sort) params.append('sort', String(sort));
    if (ascending !== undefined) params.append('ascending', String(ascending));
    if (recurrence) params.append('recurrence', String(recurrence));
    if (optimized !== undefined) params.append('optimized', String(optimized));
    
    // Handle array parameters
    if (events_tag) {
      const tags = Array.isArray(events_tag) ? events_tag : [events_tag];
      tags.forEach(tag => params.append('events_tag', String(tag)));
    }
    if (exclude_tag_id) {
      const excludeTags = Array.isArray(exclude_tag_id) ? exclude_tag_id : [exclude_tag_id];
      excludeTags.forEach(tagId => params.append('exclude_tag_id', String(tagId)));
    }

    const response = await fetch(`https://gamma-api.polymarket.com/public-search?${params}`);
    
    if (!response.ok) {
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error searching Polymarket:', error);
    res.status(500).json({
      error: 'Failed to search',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket tags endpoint - List all tags
app.get('/api/tags', async (req: Request, res: Response) => {
  try {
    const { limit = 20, offset = 0, order, ascending = true, include_template = false, is_carousel } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      limit: String(limit),
      offset: String(offset),
      ascending: String(ascending),
      include_template: String(include_template)
    });

    if (order) params.append('order', String(order));
    if (is_carousel !== undefined) params.append('is_carousel', String(is_carousel));

    const response = await fetch(`https://gamma-api.polymarket.com/tags?${params}`);
    
    if (!response.ok) {
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket tags:', error);
    res.status(500).json({
      error: 'Failed to fetch tags',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket tag by ID endpoint - Get a specific tag by ID
app.get('/api/tags/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { include_template = false } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      include_template: String(include_template)
    });

    const response = await fetch(`https://gamma-api.polymarket.com/tags/${id}?${params}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Tag not found',
          message: `No tag found with ID: ${id}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket tag by ID:', error);
    res.status(500).json({
      error: 'Failed to fetch tag',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket tag by slug endpoint - Get a specific tag by slug
app.get('/api/tags/slug/:slug', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const { include_template = false } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      include_template: String(include_template)
    });

    const response = await fetch(`https://gamma-api.polymarket.com/tags/slug/${slug}?${params}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Tag not found',
          message: `No tag found with slug: ${slug}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching Polymarket tag by slug:', error);
    res.status(500).json({
      error: 'Failed to fetch tag',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket related tags relationships by ID - Get relationship info between tags
app.get('/api/tags/:id/related-tags', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { omit_empty = false, status } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      omit_empty: String(omit_empty)
    });

    if (status && ['active', 'closed', 'all'].includes(String(status))) {
      params.append('status', String(status));
    }

    const response = await fetch(`https://gamma-api.polymarket.com/tags/${id}/related-tags?${params}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Tag not found',
          message: `No tag found with ID: ${id}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching related tags relationships by ID:', error);
    res.status(500).json({
      error: 'Failed to fetch related tags relationships',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket related tags relationships by slug - Get relationship info between tags
app.get('/api/tags/slug/:slug/related-tags', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const { omit_empty = false, status } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      omit_empty: String(omit_empty)
    });

    if (status && ['active', 'closed', 'all'].includes(String(status))) {
      params.append('status', String(status));
    }

    const response = await fetch(`https://gamma-api.polymarket.com/tags/slug/${slug}/related-tags?${params}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Tag not found',
          message: `No tag found with slug: ${slug}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching related tags relationships by slug:', error);
    res.status(500).json({
      error: 'Failed to fetch related tags relationships',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket related tags by ID - Get full tag objects related to a tag
app.get('/api/tags/:id/related-tags/tags', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { omit_empty = false, status } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      omit_empty: String(omit_empty)
    });

    if (status && ['active', 'closed', 'all'].includes(String(status))) {
      params.append('status', String(status));
    }

    const response = await fetch(`https://gamma-api.polymarket.com/tags/${id}/related-tags/tags?${params}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Tag not found',
          message: `No tag found with ID: ${id}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching related tags by ID:', error);
    res.status(500).json({
      error: 'Failed to fetch related tags',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Polymarket related tags by slug - Get full tag objects related to a tag
app.get('/api/tags/slug/:slug/related-tags/tags', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const { omit_empty = false, status } = req.query;
    
    // Build query parameters
    const params = new URLSearchParams({
      omit_empty: String(omit_empty)
    });

    if (status && ['active', 'closed', 'all'].includes(String(status))) {
      params.append('status', String(status));
    }

    const response = await fetch(`https://gamma-api.polymarket.com/tags/slug/${slug}/related-tags/tags?${params}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        return res.status(404).json({
          error: 'Tag not found',
          message: `No tag found with slug: ${slug}`
        });
      }
      throw new Error(`Polymarket API returned ${response.status}`);
    }
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching related tags by slug:', error);
    res.status(500).json({
      error: 'Failed to fetch related tags',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Historical price data endpoint (CLOB API)
app.get('/api/prices-history', async (req: Request, res: Response) => {
  try {
    const { market, startTs, endTs, interval, fidelity } = req.query;

    if (!market) {
      return res.status(400).json({ error: 'market parameter is required (CLOB token ID)' });
    }

    // Build query parameters
    const params = new URLSearchParams({
      market: String(market)
    });

    // Add optional parameters
    if (startTs) params.append('startTs', String(startTs));
    if (endTs) params.append('endTs', String(endTs));
    if (interval) params.append('interval', String(interval));
    if (fidelity) params.append('fidelity', String(fidelity));

    const response = await fetch(`https://clob.polymarket.com/prices-history?${params}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({ 
        error: `CLOB API error: ${response.statusText}`,
        details: errorText
      });
    }

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching price history:', error);
    res.status(500).json({ error: 'Failed to fetch price history' });
  }
});

// Root endpoint
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Welcome to Info API - Polymarket Gamma API Proxy',
    version: '2.0.0',
    description: 'Complete Polymarket Gamma API implementation with Events, Markets, Tags, Sports, and Search',
    documentation: 'https://docs.polymarket.com/developers/gamma-markets-api',
    endpoints: {
      health: '/health',
      
      // Search
      search: '/api/search?q=election&search_tags=true&search_profiles=false',
      
      // Events (Recommended - contains markets)
      events: '/api/events?limit=10&offset=0&closed=false&order=id&ascending=false',
      eventBySlug: '/api/events/slug/:slug (RECOMMENDED for specific events)',
      eventById: '/api/events/:id',
      
      // Markets
      markets: '/api/markets?limit=10&offset=0&closed=false&tag_id=&order=',
      marketBySlug: '/api/markets/slug/:slug (RECOMMENDED for specific markets)',
      marketById: '/api/markets/:id?include_tag=false',
      
      // Price History (CLOB API for charts)
      priceHistory: '/api/prices-history?market=<clobTokenId>&interval=1d&fidelity=60',
      
      // Sports
      sports: '/api/sports (Get sports metadata, tags, and configuration)',
      teams: '/api/teams?limit=50&league=&name=&abbreviation=',
      
      // Tags
      tags: '/api/tags?limit=20&offset=0',
      tagById: '/api/tags/:id?include_template=false',
      tagBySlug: '/api/tags/slug/:slug?include_template=false',
      
      // Related Tags
      relatedTagsById: '/api/tags/:id/related-tags?omit_empty=false&status=all',
      relatedTagsBySlug: '/api/tags/slug/:slug/related-tags?omit_empty=false&status=all',
      relatedTagObjectsById: '/api/tags/:id/related-tags/tags?omit_empty=false&status=all',
      relatedTagObjectsBySlug: '/api/tags/slug/:slug/related-tags/tags?omit_empty=false&status=all'
    },
    bestPractices: {
      search: 'Use /api/search?q=<query> to find markets, events, tags, and profiles',
      sports: 'Use /api/sports to get tag IDs for filtering sports markets',
      fetchSpecificMarket: 'Use /api/markets/slug/:slug or /api/events/slug/:slug',
      fetchByCategory: 'Use /api/events?tag_id=XXX or /api/markets?tag_id=XXX',
      fetchAllActive: 'Use /api/events?order=id&ascending=false&closed=false (most efficient)',
      pagination: 'Use limit and offset parameters for large datasets',
      priceHistory: 'Use /api/prices-history with clobTokenIds from market data for historical charts'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📊 Health check available at http://localhost:${PORT}/health`);
});

export default app;

