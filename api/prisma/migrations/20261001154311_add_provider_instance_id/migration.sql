/*
  Warnings:

  - A unique constraint covering the columns `[providerInstanceId]` on the table `WhatsAppInstance` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `providerInstanceId` to the `WhatsAppInstance` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "WhatsAppInstance" ADD COLUMN     "providerInstanceId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "WhatsAppInstance_providerInstanceId_key" ON "WhatsAppInstance"("providerInstanceId");
