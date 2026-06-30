/*
  Warnings:

  - You are about to drop the column `subtitles` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the `categories` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "subtitles",
ADD COLUMN     "categories" TEXT;

-- DropTable
DROP TABLE "categories";
