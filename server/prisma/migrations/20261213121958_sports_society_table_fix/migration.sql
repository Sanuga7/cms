/*
  Warnings:

  - You are about to drop the column `category` on the `gallery_albums` table. All the data in the column will be lost.
  - You are about to drop the column `category_id` on the `sports` table. All the data in the column will be lost.
  - You are about to drop the `SportsCategory` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `category_id` to the `gallery_albums` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "sports" DROP CONSTRAINT "sports_category_id_fkey";

-- AlterTable
ALTER TABLE "gallery_albums" DROP COLUMN "category",
ADD COLUMN     "category_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "sports" DROP COLUMN "category_id";

-- DropTable
DROP TABLE "SportsCategory";

-- CreateTable
CREATE TABLE "GalleryCategory" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(50) NOT NULL,

    CONSTRAINT "GalleryCategory_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "gallery_albums" ADD CONSTRAINT "gallery_albums_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "GalleryCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
