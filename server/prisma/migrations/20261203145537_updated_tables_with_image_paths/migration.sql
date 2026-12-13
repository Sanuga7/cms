/*
  Warnings:

  - Added the required column `path_id` to the `Administration` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Administration" ADD COLUMN     "path_id" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "Administration" ADD CONSTRAINT "Administration_path_id_fkey" FOREIGN KEY ("path_id") REFERENCES "misc_resources"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
