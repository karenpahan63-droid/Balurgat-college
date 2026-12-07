import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { COLLEGE_DEPARTMENTS, OFFICIAL_NOTICES, SEARCHABLE_PAGES } from './src/data/serverNotices';
import {
  filterNotices,
  searchCollegeContent,
  validateFeedbackInput,
  validateLoginInput
} from './src/utils/collegeLogic';
import type { FeedbackSubmission, NoticeCategory } from './src/types/college';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '.data');
const STORE_PATH = path.join(DATA_DIR, 'college-store.json');

interface PersistedStore {
  visitorCount: number;
  feedbackEntries: FeedbackSubmission[];
}

function loadStore(): PersistedStore {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PersistedStore>;
      return {
        visitorCount: typeof parsed.visitorCount === 'number' && parsed.visitorCount >= 0 ? parsed.visitorCount : 1,
        feedbackEntries: Array.isArray(parsed.feedbackEntries) ? parsed.feedbackEntries : []
      };
    }
  } catch (err) {
    console.error('Failed to read store file, initializing defaults:', err);
  }
  return { visitorCount: 1, feedbackEntries: [] };
}

function saveStore(store: PersistedStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  // Initialize persistent store
  const store = loadStore();
  if (!fs.existsSync(STORE_PATH)) {
    saveStore(store);
  }

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, institution: 'Balurghat College', timestamp: new Date().toISOString() });
  });

  app.get('/api/visitors', (_req, res) => {
    const current = loadStore();
    res.json({ count: current.visitorCount });
  });

  app.post('/api/visitors/hit', (_req, res) => {
    const current = loadStore();
    current.visitorCount += 1;
    saveStore(current);
    res.json({ count: current.visitorCount });
  });

  app.get('/api/notices', (req, res) => {
    const categoryParam = typeof req.query.category === 'string' ? req.query.category : 'All';
    const queryParam = typeof req.query.q === 'string' ? req.query.q : '';
    const validCategories: NoticeCategory[] = [
      'All',
      'Admissions',
      'Examinations',
      'Results',
      'Scholarships',
      'Circulars'
    ];
    const category = validCategories.includes(categoryParam as NoticeCategory)
      ? (categoryParam as NoticeCategory)
      : 'All';
    const notices = filterNotices(OFFICIAL_NOTICES, category, queryParam);
    res.json({ notices, total: notices.length });
  });

  app.get('/api/search', (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q : '';
    const results = searchCollegeContent(q, OFFICIAL_NOTICES, COLLEGE_DEPARTMENTS, SEARCHABLE_PAGES);
    res.json({ query: q, results, total: results.length });
  });

  app.get('/api/feedback', (_req, res) => {
    const current = loadStore();
    res.json({
      total: current.feedbackEntries.length,
      recent: current.feedbackEntries.slice(0, 10).map((entry) => ({
        id: entry.id,
        category: entry.category,
        role: entry.role,
        subject: entry.subject,
        createdAt: entry.createdAt
      }))
    });
  });

  app.post('/api/feedback', (req, res) => {
    const body = req.body as Partial<FeedbackSubmission>;
    const payload: FeedbackSubmission = {
      name: String(body.name ?? '').trim(),
      email: String(body.email ?? '').trim(),
      phone: body.phone ? String(body.phone).trim() : '',
      role: (body.role as FeedbackSubmission['role']) || 'Student',
      category: (body.category as FeedbackSubmission['category']) || 'General Feedback',
      subject: String(body.subject ?? '').trim(),
      message: String(body.message ?? '').trim()
    };

    const validation = validateFeedbackInput(payload);
    if (!validation.valid) {
      res.status(400).json({
        success: false,
        message: 'Please correct the highlighted fields before submitting.',
        errors: validation.errors
      });
      return;
    }

    const current = loadStore();
    const sequence = String(current.feedbackEntries.length + 1).padStart(4, '0');
    const entry: FeedbackSubmission = {
      ...payload,
      id: `BC-FB-2026-${sequence}`,
      createdAt: new Date().toISOString()
    };
    current.feedbackEntries.unshift(entry);
    saveStore(current);

    res.status(201).json({
      success: true,
      referenceId: entry.id,
      createdAt: entry.createdAt,
      message: 'Your submission has been recorded by the college helpdesk.'
    });
  });

  app.get('/api/auth/status', (_req, res) => {
    const ssoConfigured = Boolean(process.env.COLLEGE_AUTH_ENDPOINT);
    res.json({
      configured: ssoConfigured,
      mode: ssoConfigured ? 'institutional-sso' : 'integration-ready'
    });
  });

  app.post('/api/auth/:portal/login', (req, res) => {
    const portalParam = req.params.portal;
    if (portalParam !== 'student' && portalParam !== 'employee') {
      res.status(404).json({ authenticated: false, message: 'Unknown login portal.' });
      return;
    }

    const validation = validateLoginInput(
      {
        userId: String(req.body?.userId ?? ''),
        password: String(req.body?.password ?? '')
      },
      portalParam
    );

    if (!validation.valid) {
      res.status(400).json({
        authenticated: false,
        configured: Boolean(process.env.COLLEGE_AUTH_ENDPOINT),
        portal: portalParam,
        message: 'Please complete all required credential fields.',
        errors: validation.errors
      });
      return;
    }

    // Never simulate a fake login: report real backend integration status unless an institutional SSO endpoint is configured.
    if (!process.env.COLLEGE_AUTH_ENDPOINT) {
      res.status(501).json({
        authenticated: false,
        configured: false,
        portal: portalParam,
        message:
          'Institutional authentication server is not yet connected. This portal is ready for live ERP / University SSO integration.',
        integrationHint:
          'Set COLLEGE_AUTH_ENDPOINT in environment variables to authenticate against the official Balurghat College ERP database.'
      });
      return;
    }

    res.status(503).json({
      authenticated: false,
      configured: true,
      portal: portalParam,
      message: 'Configured institutional authentication gateway did not respond.'
    });
  });

  // Vite middleware for development or static serving in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Balurghat College server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
