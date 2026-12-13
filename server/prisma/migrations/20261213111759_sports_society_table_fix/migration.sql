/*
  Warnings:

  - Added the required column `mic` to the `societies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mic` to the `sports` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "societies" ADD COLUMN     "mic" VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE "sports" ADD COLUMN     "mic" VARCHAR(255) NOT NULL;

-- CreateTable
CREATE TABLE "SocietyFocusAreas" (
    "id" SERIAL NOT NULL,
    "focusArea" VARCHAR(255) NOT NULL,
    "society_id" INTEGER NOT NULL,

    CONSTRAINT "SocietyFocusAreas_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SocietyFocusAreas" ADD CONSTRAINT "SocietyFocusAreas_society_id_fkey" FOREIGN KEY ("society_id") REFERENCES "societies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
