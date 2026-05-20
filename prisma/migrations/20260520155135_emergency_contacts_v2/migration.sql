/*
  Warnings:

  - A unique constraint covering the columns `[user_id,ordre]` on the table `EmergencyContact` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `ordre` to the `EmergencyContact` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Sexe" AS ENUM ('homme', 'femme', 'autre');

-- CreateEnum
CREATE TYPE "TypePermis" AS ENUM ('A', 'B', 'C', 'D', 'EB', 'EC');

-- DropIndex
DROP INDEX "EmergencyContact_user_id_key";

-- AlterTable
ALTER TABLE "EmergencyContact" ADD COLUMN     "groupe_sanguin" "BloodGroup",
ADD COLUMN     "obligatoire" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "ordre" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "adresse" TEXT,
ADD COLUMN     "age" INTEGER,
ADD COLUMN     "sexe" "Sexe",
ADD COLUMN     "type_permis" "TypePermis";

-- AlterTable
ALTER TABLE "Vehicle" ADD COLUMN     "modele" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "EmergencyContact_user_id_ordre_key" ON "EmergencyContact"("user_id", "ordre");
