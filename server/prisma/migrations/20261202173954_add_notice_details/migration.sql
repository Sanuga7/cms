/*
  Warnings:

  - Added the required column `description` to the `notices` table without a default value. This is not possible if the table is not empty.
  - Added the required column `resourceUrl` to the `notices` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "notices" ADD COLUMN     "description" VARCHAR(255) NOT NULL,
ADD COLUMN     "resourceUrl" TEXT NOT NULL;
