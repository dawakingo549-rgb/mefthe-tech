import dotenv from 'dotenv';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, '.data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');
// ---- Admin / image overrides ----
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const IMAGES_FILE = path.join(DATA_DIR, 'images.json');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const SLOT_RE = /^(founder|project|team)-[a-z0-9-]{1,50}$/;
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const sessions = new Map<string, number>(); // token -> expiry (ms)
const failedLogins = new Map<string, { count: number; first: number }>();

function readImages(): Record<string, string> {
  try {
    if (!fs.existsSync(IMAGES_FILE)) return {};
    const parsed = JSON.parse(fs.readFileSync(IMAGES_FILE, 'utf-8'));
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeImages(map: Record<string, string>): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(IMAGES_FILE, JSON.stringify(map, null, 2), 'utf-8');
}

function detectImageExt(buf: Buffer): 'jpg' | 'png' | 'webp' | null {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.length > 12 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buf.length > 12 && buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP') return 'webp';
  return null;
}

function removeUploadFile(url: string | undefined): void {
  if (!url) return;
  const name = path.basename(url.split('?')[0]);
  const file = path.join(UPLOADS_DIR, name);
  if (file.startsWith(UPLOADS_DIR) && fs.existsSync(file)) fs.unlinkSync(file);
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const expiry = sessions.get(token);
  if (!expiry || expiry < Date.now()) {
    sessions.delete(token);
    return res.status(401).json({ ok: false, error: 'Please log in again.' });
  }
  next();
}

interface InquiryRecord {
  id: string;
  fullName: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  description: string;
  submittedAt: string;
  status: 'received';
}

function readInquiries(): InquiryRecord[] {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) return [];
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeInquiries(records: InquiryRecord[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(records, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  
    // Image uploads arrive as base64 JSON, so this route gets a bigger limit.
  // It must be registered BEFORE the global parser below.
  app.use('/api/admin/images', express.json({ limit: '8mb' }));
  app.use(express.json({ limit: '1mb' }));

  // Uploaded images (filenames are unique per upload, so long caching is safe)
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  app.use(
    '/uploads',
    express.static(UPLOADS_DIR, {
      maxAge: '1y',
      immutable: true,
      setHeaders: (res) => res.setHeader('X-Content-Type-Options', 'nosniff'),
    })
  );

  // Public: current image overrides
  app.get('/api/images', (_req, res) => {
    res.setHeader('Cache-Control', 'no-cache');
    res.json(readImages());
  });

  // Admin login
  app.post('/api/admin/login', (req, res) => {
    if (!ADMIN_PASSWORD) {
      return res.status(503).json({ ok: false, error: 'Admin is disabled. Set ADMIN_PASSWORD on the server.' });
    }
    const ip = req.ip || 'unknown';
    const rec = failedLogins.get(ip);
    if (rec && Date.now() - rec.first < 15 * 60 * 1000 && rec.count >= 10) {
      return res.status(429).json({ ok: false, error: 'Too many attempts. Try again in 15 minutes.' });
    }
    const given = typeof req.body?.password === 'string' ? req.body.password : '';
    const a = crypto.createHash('sha256').update(given).digest();
    const b = crypto.createHash('sha256').update(ADMIN_PASSWORD).digest();
    if (!crypto.timingSafeEqual(a, b)) {
      const fresh = !rec || Date.now() - rec.first >= 15 * 60 * 1000;
      failedLogins.set(ip, { count: fresh ? 1 : rec!.count + 1, first: fresh ? Date.now() : rec!.first });
      return res.status(401).json({ ok: false, error: 'Wrong password.' });
    }
    failedLogins.delete(ip);
    const token = crypto.randomBytes(32).toString('hex');
    sessions.set(token, Date.now() + 8 * 60 * 60 * 1000);
    res.json({ ok: true, token });
  });

  // Admin: replace the image in one slot
  app.put('/api/admin/images/:slot', requireAdmin, (req, res) => {
    const slot = req.params.slot;
    if (!SLOT_RE.test(slot)) return res.status(400).json({ ok: false, error: 'Invalid image slot.' });
    const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
    const m = /^data:image\/(?:jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!m) return res.status(400).json({ ok: false, error: 'Send a JPG, PNG or WebP image.' });
    const buf = Buffer.from(m[1], 'base64');
    if (buf.length > MAX_IMAGE_BYTES) return res.status(413).json({ ok: false, error: 'Image is larger than 5 MB.' });
    const ext = detectImageExt(buf);
    if (!ext) return res.status(400).json({ ok: false, error: 'File is not a valid image.' });

    const filename = `${slot}-${Date.now()}.${ext}`;
    fs.writeFileSync(path.join(UPLOADS_DIR, filename), buf);
    const map = readImages();
    removeUploadFile(map[slot]);
    map[slot] = `/uploads/${filename}`;
    writeImages(map);
    res.json({ ok: true, slot, url: map[slot] });
  });

  // Admin: go back to the default image
  app.delete('/api/admin/images/:slot', requireAdmin, (req, res) => {
    const slot = req.params.slot;
    if (!SLOT_RE.test(slot)) return res.status(400).json({ ok: false, error: 'Invalid image slot.' });
    const map = readImages();
    removeUploadFile(map[slot]);
    delete map[slot];
    writeImages(map);
    res.json({ ok: true, slot });
  });
  // Real Contact & Project Inquiry API
  app.get('/api/inquiries', (_req, res) => {
    const records = readInquiries();
    res.json({
      count: records.length,
      recent: records.slice(-5).reverse().map((r) => ({
        id: r.id,
        service: r.service,
        submittedAt: r.submittedAt,
        status: r.status,
      })),
    });
  });

  app.post('/api/inquiries', (req, res) => {
    const body = req.body || {};
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const service = typeof body.service === 'string' ? body.service.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
    const description =
      typeof body.description === 'string' ? body.description.trim() : '';

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!service) {
      fieldErrors.service = 'Please select a required service.';
    }
    if (description.length < 10) {
      fieldErrors.description =
        'Please provide a brief project description (at least 10 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields.',
        fields: fieldErrors,
      });
    }

    const existing = readInquiries();
    const record: InquiryRecord = {
      id: `MFT-${String(existing.length + 101).padStart(4, '0')}`,
      fullName,
      email,
      ...(company ? { company } : {}),
      service,
      ...(budget ? { budget } : {}),
      description,
      submittedAt: new Date().toISOString(),
      status: 'received',
    };

    writeInquiries([...existing, record]);

    return res.status(201).json({
      ok: true,
      inquiry: {
        id: record.id,
        fullName: record.fullName,
        service: record.service,
        submittedAt: record.submittedAt,
        status: record.status,
      },
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
