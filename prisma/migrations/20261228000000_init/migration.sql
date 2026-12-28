-- CreateEnum
CREATE TYPE "BowlStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- CreateTable
CREATE TABLE "Bowl" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "tagline" TEXT NOT NULL DEFAULT '',
    "baseName" TEXT NOT NULL,
    "baseDetails" TEXT NOT NULL DEFAULT '',
    "proteinName" TEXT NOT NULL,
    "proteinDetails" TEXT NOT NULL DEFAULT '',
    "sauceName" TEXT NOT NULL,
    "sauceDetails" TEXT NOT NULL DEFAULT '',
    "toppings" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "method" TEXT NOT NULL DEFAULT '',
    "minutes" INTEGER,
    "serves" INTEGER,
    "photoUrl" TEXT,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "status" "BowlStatus" NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Bowl_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Bowl_slug_key" ON "Bowl"("slug");

-- CreateIndex
CREATE INDEX "Bowl_status_idx" ON "Bowl"("status");

-- CreateIndex
CREATE INDEX "Bowl_tags_idx" ON "Bowl" USING GIN ("tags");
