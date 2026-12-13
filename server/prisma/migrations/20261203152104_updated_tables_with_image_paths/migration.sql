/*
  Warnings:

  - Added the required column `year` to the `Administration` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Administration" ADD COLUMN     "year" VARCHAR(4) NOT NULL;
