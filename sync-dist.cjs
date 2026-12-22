const fs = require('fs');
const path = require('path');

function syncDist() {
  const srcDir = path.resolve('frontend/dist');
  const destDir = path.resolve('backend/dist');

  if (fs.existsSync(srcDir)) {
    if (fs.existsSync(destDir)) {
      fs.rmSync(destDir, { recursive: true, force: true });
    }
    fs.mkdirSync(destDir, { recursive: true });
    fs.cpSync(srcDir, destDir, { recursive: true });
    console.log('✅ Synchronized frontend/dist to backend/dist successfully.');
  } else {
    console.warn('⚠️ frontend/dist does not exist.');
  }
}

function syncCatalogJson() {
  const productsTsPath = path.resolve('frontend/src/data/products.ts');
  const outJsonPath = path.resolve('backend/data/products.json');

  if (!fs.existsSync(productsTsPath)) {
    console.warn('⚠️ frontend/src/data/products.ts does not exist.');
    return;
  }

  const content = fs.readFileSync(productsTsPath, 'utf8');
  const startMarker = 'const RAW_PRODUCTS: Product[] = [';
  const endMarker = '\nexport const PRODUCTS: Product[]';
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1) {
    console.warn('⚠️ Could not locate RAW_PRODUCTS array in products.ts.');
    return;
  }

  const arrayLiteral = content.slice(startIdx + 'const RAW_PRODUCTS: Product[] = '.length, endIdx).trim().replace(/;$/, '');
  const products = JSON.parse(arrayLiteral).map((p) => ({
    ...p,
    rentalPrice: Math.round((p.salePrice || p.price || 0) * 0.30),
  }));

  const outDir = path.dirname(outJsonPath);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  fs.writeFileSync(outJsonPath, JSON.stringify(products, null, 2), 'utf8');
  console.log(`✅ Exported ${products.length} products to backend/data/products.json.`);
}

syncDist();
syncCatalogJson();
