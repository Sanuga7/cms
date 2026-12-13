/*
  Warnings:

  - Added the required column `type_id` to the `misc_resources` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "misc_resources" ADD COLUMN     "type_id" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "category" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(150) NOT NULL,

    CONSTRAINT "category_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "misc_resources" ADD CONSTRAINT "misc_resources_type_id_fkey" FOREIGN KEY ("type_id") REFERENCES "category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
