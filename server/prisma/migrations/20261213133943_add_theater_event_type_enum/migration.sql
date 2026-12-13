/*
  Warnings:

  - Changed the type of `event_type` on the `theater_bookings` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "TheaterEventType" AS ENUM ('Stage Drama', 'Musical Concert', 'School / Alumni Event', 'Seminar / Ceremony', 'Other');

-- AlterTable
ALTER TABLE "theater_bookings" DROP COLUMN "event_type",
ADD COLUMN     "event_type" "TheaterEventType" NOT NULL;

-- CreateTable
CREATE TABLE "TheaterEvents" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(200) NOT NULL,
    "event_date" TIMESTAMP(3) NOT NULL,
    "category_id" INTEGER NOT NULL,
    "event_from" VARCHAR(20) NOT NULL,
    "event_to" VARCHAR(20) NOT NULL,
    "organisedBy" VARCHAR(255) NOT NULL,
    "status_id" INTEGER NOT NULL,

    CONSTRAINT "TheaterEvents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TheaterEventCategory" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(255) NOT NULL,

    CONSTRAINT "TheaterEventCategory_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "TheaterEvents" ADD CONSTRAINT "TheaterEvents_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "Status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TheaterEvents" ADD CONSTRAINT "TheaterEvents_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "TheaterEventCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
