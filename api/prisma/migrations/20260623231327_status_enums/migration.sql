/*
  Warnings:

  - You are about to drop the column `externalId` on the `Channel` table. All the data in the column will be lost.
  - You are about to drop the column `externalName` on the `Channel` table. All the data in the column will be lost.
  - You are about to drop the column `instanceId` on the `Channel` table. All the data in the column will be lost.
  - You are about to drop the `Instance` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `businessId` to the `Channel` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `status` on the `Channel` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "ChannelStatus" AS ENUM ('CREATING', 'ACTIVE', 'DISABLED', 'ERROR');

-- CreateEnum
CREATE TYPE "WhatsAppInstanceStatus" AS ENUM ('CREATED', 'CONNECTING', 'CONNECTED', 'DISCONNECTED', 'ERROR');

-- CreateEnum
CREATE TYPE "InstagramInstanceStatus" AS ENUM ('CREATED', 'CONNECTING', 'CONNECTED', 'DISCONNECTED', 'ERROR');

-- DropForeignKey
ALTER TABLE "Business" DROP CONSTRAINT "Business_userId_fkey";

-- DropForeignKey
ALTER TABLE "Channel" DROP CONSTRAINT "Channel_instanceId_fkey";

-- AlterTable
ALTER TABLE "Channel" DROP COLUMN "externalId",
DROP COLUMN "externalName",
DROP COLUMN "instanceId",
ADD COLUMN     "businessId" TEXT NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" "ChannelStatus" NOT NULL;

-- DropTable
DROP TABLE "Instance";

-- CreateTable
CREATE TABLE "WhatsAppInstance" (
    "id" TEXT NOT NULL,
    "channelId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "accessToken" TEXT NOT NULL,
    "status" "WhatsAppInstanceStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WhatsAppInstance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InstagramInstance" (
    "id" TEXT NOT NULL,
    "channelId" TEXT NOT NULL,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "instagramAccountId" TEXT,
    "pageId" TEXT,
    "status" "InstagramInstanceStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstagramInstance_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "WhatsAppInstance_channelId_key" ON "WhatsAppInstance"("channelId");

-- CreateIndex
CREATE UNIQUE INDEX "WhatsAppInstance_accessToken_key" ON "WhatsAppInstance"("accessToken");

-- CreateIndex
CREATE UNIQUE INDEX "InstagramInstance_channelId_key" ON "InstagramInstance"("channelId");

-- AddForeignKey
ALTER TABLE "Business" ADD CONSTRAINT "Business_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Channel" ADD CONSTRAINT "Channel_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "Business"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WhatsAppInstance" ADD CONSTRAINT "WhatsAppInstance_channelId_fkey" FOREIGN KEY ("channelId") REFERENCES "Channel"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstagramInstance" ADD CONSTRAINT "InstagramInstance_channelId_fkey" FOREIGN KEY ("channelId") REFERENCES "Channel"("id") ON DELETE CASCADE ON UPDATE CASCADE;
