/*
  Warnings:

  - You are about to drop the column `category` on the `societies` table. All the data in the column will be lost.
  - Added the required column `category_id` to the `societies` table without a default value. This is not possible if the table is not empty.
  - Added the required column `category_id` to the `sports` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Administration" ALTER COLUMN "year" DROP NOT NULL;

-- AlterTable
ALTER TABLE "societies" DROP COLUMN "category",
ADD COLUMN     "category_id" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "sports" ADD COLUMN     "category_id" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "SportsCategory" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(50) NOT NULL,

    CONSTRAINT "SportsCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SportsAchievements" (
    "id" SERIAL NOT NULL,
    "achievement" VARCHAR(255) NOT NULL,
    "sport_id" INTEGER NOT NULL,

    CONSTRAINT "SportsAchievements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SocietyCategory" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(50) NOT NULL,

    CONSTRAINT "SocietyCategory_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "sports" ADD CONSTRAINT "sports_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "SportsCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SportsAchievements" ADD CONSTRAINT "SportsAchievements_sport_id_fkey" FOREIGN KEY ("sport_id") REFERENCES "sports"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "societies" ADD CONSTRAINT "societies_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "SocietyCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
