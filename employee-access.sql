-- Run in Supabase SQL Editor. No employee passwords or accounting data.
BEGIN;
CREATE TABLE IF NOT EXISTS sanford_private.employee_access (
  username text PRIMARY KEY CHECK (username IN ('ADMIN01','ADMIN02','ADMIN03','SALES01','SALES02','GODOWN01','GODOWN02')),
  user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL,
  role text NOT NULL CHECK (role IN ('admin','sales','godown')),
  enabled boolean NOT NULL DEFAULT false,
  CHECK ((role='admin' AND username LIKE 'ADMIN%') OR (role='sales' AND username LIKE 'SALES%') OR (role='godown' AND username LIKE 'GODOWN%'))
);
ALTER TABLE sanford_private.employee_access ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON sanford_private.employee_access FROM PUBLIC, anon, authenticated;
INSERT INTO sanford_private.employee_access(username,role) VALUES
('ADMIN01','admin'),('ADMIN02','admin'),('ADMIN03','admin'),
('SALES01','sales'),('SALES02','sales'),('GODOWN01','godown'),('GODOWN02','godown')
ON CONFLICT (username) DO NOTHING;
COMMIT;
SELECT username, role, enabled, user_id IS NOT NULL AS linked
FROM sanford_private.employee_access ORDER BY username;
