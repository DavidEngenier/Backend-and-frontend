-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "subtitles" TEXT;

-- CreateTable
CREATE TABLE "categories" (
    "tittles" TEXT NOT NULL,
    "subtitles" TEXT NOT NULL,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("tittles")
);

-- CreateTable
CREATE TABLE "Invoices" (
    "id" INTEGER NOT NULL,
    "User_id" INTEGER NOT NULL,
    "amount" INTEGER NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Invoices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Invoices_details" (
    "id" INTEGER NOT NULL,
    "id_invoice" INTEGER NOT NULL,
    "id_product" INTEGER NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "prices_unit" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Invoices_details_pkey" PRIMARY KEY ("id")
);
