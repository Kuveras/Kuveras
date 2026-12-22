import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import sheetRoutes from './routes/sheetRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import { getSiteOrigin, renderRobotsTxt, renderSitemapXml, renderSeoHtml } from './services/seoService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Body parser & CORS
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect Database
connectDB();

// API Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'Kuveras Fine Jewellery API',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/sheets', sheetRoutes);

// Determine dist directory (check backend/dist first, then ../frontend/dist)
const localDistPath = path.join(__dirname, 'dist');
const parentDistPath = path.join(__dirname, '../frontend/dist');
const distPath = fs.existsSync(parentDistPath) ? parentDistPath : localDistPath;

console.log(`📁 Serving static assets from: ${distPath}`);
app.use(
  '/assets',
  express.static(path.join(distPath, 'assets'), {
    maxAge: '1y',
    immutable: true,
  })
);
app.use(express.static(distPath, { index: false }));

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(renderRobotsTxt(getSiteOrigin(req)));
});

app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml').send(renderSitemapXml(getSiteOrigin(req)));
});

app.get('*', (req, res, next) => {
  if (req.originalUrl.startsWith('/api')) {
    return next();
  }
  // Never serve index.html for missing static files (JS, CSS, images, fonts, etc.)
  if (/\.(js|css|map|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|eot|json|xml|txt)$/i.test(req.path)) {
    return res.status(404).send('Not found');
  }
  const indexPath = path.join(distPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    const templateHtml = fs.readFileSync(indexPath, 'utf8');
    const renderedHtml = renderSeoHtml(req, templateHtml);
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    res.type('text/html').send(renderedHtml);
  } else {
    res.status(200).send('Kuveras Fine Jewellery MERN Backend is active.');
  }
});

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Kuveras MERN Server running on port ${PORT}`);
});
