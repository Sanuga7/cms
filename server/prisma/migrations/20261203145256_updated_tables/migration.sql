/*
  Warnings:

  - You are about to drop the column `type_id` on the `misc_resources` table. All the data in the column will be lost.
  - You are about to drop the `category` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "misc_resources" DROP CONSTRAINT "misc_resources_type_id_fkey";

-- AlterTable
ALTER TABLE "misc_resources" DROP COLUMN "type_id";

-- DropTable
DROP TABLE "category";

-- CreateTable
CREATE TABLE "Administration" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(150) NOT NULL,
    "role_id" INTEGER NOT NULL,

    CONSTRAINT "Administration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "admin_categories" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(150) NOT NULL,

    CONSTRAINT "admin_categories_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Administration" ADD CONSTRAINT "Administration_role_id_fkey" FOREIGN KEY ("role_id") REFERENCES "admin_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
