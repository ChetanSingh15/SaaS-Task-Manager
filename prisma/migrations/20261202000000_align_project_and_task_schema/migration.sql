BEGIN;

ALTER TYPE "TaskStatus" ADD VALUE IF NOT EXISTS 'BLOCKED';

DROP INDEX IF EXISTS "Project_workspaceId_key";
CREATE INDEX IF NOT EXISTS "Project_workspaceId_idx" ON "Project"("workspaceId");

COMMIT;
