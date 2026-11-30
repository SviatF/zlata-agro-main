CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, category_type TEXT NOT NULL CHECK(category_type IN ('tractor','equipment')), is_active INTEGER NOT NULL CHECK(is_active IN (0,1)), sort_order INTEGER NOT NULL DEFAULT 0, data TEXT NOT NULL CHECK(json_valid(data))); 
CREATE INDEX IF NOT EXISTS products_catalog ON products(category_type,is_active,sort_order,id);
CREATE TABLE IF NOT EXISTS admin_sessions (token_hash TEXT PRIMARY KEY, expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, created_at TEXT NOT NULL, message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending');
CREATE TABLE IF NOT EXISTS login_attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL);
