-- AlterTable
ALTER TABLE "CustomPage" ADD COLUMN     "imgId" TEXT;

-- CreateTable
CREATE TABLE "TopCustomPage" (
    "id" TEXT NOT NULL,
    "customPageId" TEXT NOT NULL,

    CONSTRAINT "TopCustomPage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TopProductGroup" (
    "id" TEXT NOT NULL,
    "productGroupId" TEXT NOT NULL,

    CONSTRAINT "TopProductGroup_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TopProduct" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "TopProduct_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TopCustomPage_customPageId_key" ON "TopCustomPage"("customPageId");

-- CreateIndex
CREATE UNIQUE INDEX "TopProductGroup_productGroupId_key" ON "TopProductGroup"("productGroupId");

-- CreateIndex
CREATE UNIQUE INDEX "TopProduct_productId_key" ON "TopProduct"("productId");

-- AddForeignKey
ALTER TABLE "TopCustomPage" ADD CONSTRAINT "TopCustomPage_customPageId_fkey" FOREIGN KEY ("customPageId") REFERENCES "CustomPage"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TopProductGroup" ADD CONSTRAINT "TopProductGroup_productGroupId_fkey" FOREIGN KEY ("productGroupId") REFERENCES "ProductGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TopProduct" ADD CONSTRAINT "TopProduct_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CustomPage" ADD CONSTRAINT "CustomPage_imgId_fkey" FOREIGN KEY ("imgId") REFERENCES "Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;
