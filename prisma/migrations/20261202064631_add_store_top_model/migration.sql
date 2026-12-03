-- CreateTable
CREATE TABLE "StoreTopProductGroup" (
    "id" TEXT NOT NULL,
    "storeId" TEXT NOT NULL,
    "productGroupId" TEXT NOT NULL,

    CONSTRAINT "StoreTopProductGroup_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StoreTopProduct" (
    "id" TEXT NOT NULL,
    "storeId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "StoreTopProduct_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StoreTopCustomPage" (
    "id" TEXT NOT NULL,
    "storeId" TEXT NOT NULL,
    "customPageId" TEXT NOT NULL,

    CONSTRAINT "StoreTopCustomPage_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "StoreTopProductGroup" ADD CONSTRAINT "StoreTopProductGroup_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoreTopProductGroup" ADD CONSTRAINT "StoreTopProductGroup_productGroupId_fkey" FOREIGN KEY ("productGroupId") REFERENCES "ProductGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoreTopProduct" ADD CONSTRAINT "StoreTopProduct_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoreTopProduct" ADD CONSTRAINT "StoreTopProduct_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoreTopCustomPage" ADD CONSTRAINT "StoreTopCustomPage_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoreTopCustomPage" ADD CONSTRAINT "StoreTopCustomPage_customPageId_fkey" FOREIGN KEY ("customPageId") REFERENCES "CustomPage"("id") ON DELETE CASCADE ON UPDATE CASCADE;
