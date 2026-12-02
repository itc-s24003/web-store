/*
  Warnings:

  - Added the required column `description` to the `CustomPage` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "CustomPage" ADD COLUMN     "description" TEXT NOT NULL;
