-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('USER', 'ADMIN');

-- AlterTable
ALTER TABLE "public"."Users" ADD COLUMN     "role" "public"."Role" NOT NULL DEFAULT 'USER';
