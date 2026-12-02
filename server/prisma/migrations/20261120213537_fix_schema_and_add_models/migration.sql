/*
  Warnings:

  - The primary key for the `Admin` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `decription` on the `Event` table. All the data in the column will be lost.
  - You are about to drop the `socities` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[role]` on the table `Role` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[status]` on the table `Status` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `category` to the `Event` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `Event` table without a default value. This is not possible if the table is not empty.
  - Added the required column `category` to the `News` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Achievement" DROP CONSTRAINT "Achievement_added_user_fkey";

-- DropForeignKey
ALTER TABLE "Achievement" DROP CONSTRAINT "Achievement_images_id_fkey";

-- DropForeignKey
ALTER TABLE "Event" DROP CONSTRAINT "Event_added_user_fkey";

-- DropForeignKey
ALTER TABLE "Event" DROP CONSTRAINT "Event_images_id_fkey";

-- DropForeignKey
ALTER TABLE "News" DROP CONSTRAINT "News_added_user_fkey";

-- DropForeignKey
ALTER TABLE "News" DROP CONSTRAINT "News_images_id_fkey";

-- DropForeignKey
ALTER TABLE "socities" DROP CONSTRAINT "socities_added_user_fkey";

-- DropForeignKey
ALTER TABLE "socities" DROP CONSTRAINT "socities_images_id_fkey";

-- DropForeignKey
ALTER TABLE "socities" DROP CONSTRAINT "socities_status_id_fkey";

-- DropForeignKey
ALTER TABLE "sports" DROP CONSTRAINT "sports_added_user_fkey";

-- DropForeignKey
ALTER TABLE "sports" DROP CONSTRAINT "sports_images_id_fkey";

-- AlterTable
ALTER TABLE "Achievement" ALTER COLUMN "title" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "images_id" DROP NOT NULL,
ALTER COLUMN "added_user" SET DATA TYPE VARCHAR(50);

-- AlterTable
ALTER TABLE "Admin" DROP CONSTRAINT "Admin_pkey",
ALTER COLUMN "username" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "last_login" DROP NOT NULL,
ADD CONSTRAINT "Admin_pkey" PRIMARY KEY ("username");

-- AlterTable
ALTER TABLE "Event" DROP COLUMN "decription",
ADD COLUMN     "category" VARCHAR(50) NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ALTER COLUMN "title" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "images_id" DROP NOT NULL,
ALTER COLUMN "added_user" SET DATA TYPE VARCHAR(50);

-- AlterTable
ALTER TABLE "News" ADD COLUMN     "category" VARCHAR(50) NOT NULL,
ALTER COLUMN "title" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "added_user" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "images_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "sports" ALTER COLUMN "title" SET DATA TYPE VARCHAR(255),
ALTER COLUMN "description" SET DATA TYPE TEXT,
ALTER COLUMN "images_id" DROP NOT NULL,
ALTER COLUMN "added_user" SET DATA TYPE VARCHAR(50);

-- DropTable
DROP TABLE "socities";

-- CreateTable
CREATE TABLE "notices" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "added_time" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "added_user" VARCHAR(50) NOT NULL,
    "status_id" INTEGER NOT NULL,

    CONSTRAINT "notices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "societies" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "category" VARCHAR(50) NOT NULL,
    "description" TEXT NOT NULL,
    "added_time" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "images_id" INTEGER,
    "status_id" INTEGER NOT NULL,
    "added_user" VARCHAR(50) NOT NULL,

    CONSTRAINT "societies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "gallery_albums" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "category" VARCHAR(50) NOT NULL,
    "album_date" VARCHAR(50) NOT NULL,
    "external_url" TEXT NOT NULL,
    "platform" VARCHAR(50) NOT NULL,
    "added_time" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "images_id" INTEGER,
    "status_id" INTEGER NOT NULL,
    "added_user" VARCHAR(50) NOT NULL,

    CONSTRAINT "gallery_albums_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "theater_bookings" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "email" VARCHAR(150) NOT NULL,
    "phone" VARCHAR(30) NOT NULL,
    "event_date" TIMESTAMP(3) NOT NULL,
    "event_type" VARCHAR(50) NOT NULL,
    "message" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status_id" INTEGER NOT NULL,

    CONSTRAINT "theater_bookings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Role_role_key" ON "Role"("role");

-- CreateIndex
CREATE UNIQUE INDEX "Status_status_key" ON "Status"("status");

-- AddForeignKey
ALTER TABLE "News" ADD CONSTRAINT "News_added_user_fkey" FOREIGN KEY ("added_user") REFERENCES "Admin"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "News" ADD CONSTRAINT "News_images_id_fkey" FOREIGN KEY ("images_id") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notices" ADD CONSTRAINT "notices_added_user_fkey" FOREIGN KEY ("added_user") REFERENCES "Admin"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notices" ADD CONSTRAINT "notices_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "Status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Achievement" ADD CONSTRAINT "Achievement_images_id_fkey" FOREIGN KEY ("images_id") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Achievement" ADD CONSTRAINT "Achievement_added_user_fkey" FOREIGN KEY ("added_user") REFERENCES "Admin"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sports" ADD CONSTRAINT "sports_images_id_fkey" FOREIGN KEY ("images_id") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sports" ADD CONSTRAINT "sports_added_user_fkey" FOREIGN KEY ("added_user") REFERENCES "Admin"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "societies" ADD CONSTRAINT "societies_images_id_fkey" FOREIGN KEY ("images_id") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "societies" ADD CONSTRAINT "societies_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "Status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "societies" ADD CONSTRAINT "societies_added_user_fkey" FOREIGN KEY ("added_user") REFERENCES "Admin"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_images_id_fkey" FOREIGN KEY ("images_id") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_added_user_fkey" FOREIGN KEY ("added_user") REFERENCES "Admin"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gallery_albums" ADD CONSTRAINT "gallery_albums_images_id_fkey" FOREIGN KEY ("images_id") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gallery_albums" ADD CONSTRAINT "gallery_albums_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "Status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "gallery_albums" ADD CONSTRAINT "gallery_albums_added_user_fkey" FOREIGN KEY ("added_user") REFERENCES "Admin"("username") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "theater_bookings" ADD CONSTRAINT "theater_bookings_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "Status"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
