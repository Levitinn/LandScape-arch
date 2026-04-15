-- AlterTable
ALTER TABLE "ProjectObject"
ADD COLUMN "projectNumber" TEXT,
ADD COLUMN "chiefArchitectName" TEXT,
ADD COLUMN "contacts" JSONB,
ADD COLUMN "contracts" JSONB;
