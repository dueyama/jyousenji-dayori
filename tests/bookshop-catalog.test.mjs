import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";
import { buildNotificationMessage } from "../scripts/notification-message.mjs";

async function loadCatalogs() {
  const source = await readFile(
    new URL("../src/data/bookshop.ts", import.meta.url),
    "utf8",
  );
  const withoutImages = source.replace(
    /import (\w+) from "(\.\.\/assets\/books\/[^\"]+)";/g,
    (_, name, src) => `const ${name} = { src: ${JSON.stringify(src)} };`,
  );
  const { outputText } = ts.transpileModule(withoutImages, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ESNext,
    },
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
  );
}

test("fifth catalog restocks the approved autumn quantities without inventing sales", async () => {
  const data = await loadCatalogs();
  const current = data.currentBookshopCatalog;
  const autumn = data.bookshopCatalogs.find(
    (c) => c.id === "2026-autumn-houza",
  );
  const bon = data.bookshopCatalogs.find((c) => c.id === "2026-bon-houza");
  assert.equal(current.id, "2026-buppu-houonkou");
  assert.equal(current.eventNumber, 5);
  assert.equal(current.eventId, "2026-11-27-saizu-buppu-houonkou");
  assert.equal(current.eventStartAt, "2026-11-28T13:30:00+09:00");
  assert.equal(current.assortmentSourceId, autumn.id);
  assert.equal(
    data.bookshopCatalogs.filter((c) => c.status === "current").length,
    1,
  );
  assert.equal(autumn.status, "ended");
  assert.equal(bon.status, "ended");
  assert.deepEqual(
    Object.keys(current.stockById),
    Object.keys(autumn.stockById),
  );
  assert.deepEqual(current.stockById, autumn.stockById);
  assert.equal(data.getBookshopCatalogBooks(current).length, 21);
  assert.equal(data.getBookshopStockTotal(current), 37);
  assert.deepEqual(current.newArrivalIds, []);
  assert.equal(current.cumulativeSoldAsOf, "2026-08-08");
  assert.equal(current.cumulativeSoldTotal, 29);
  assert.deepEqual(current.cumulativeSoldById, autumn.cumulativeSoldById);
  assert.equal(data.getBookshopStockTotal(autumn), 37);
  assert.equal(data.getBookshopStockTotal(bon), 31);
  assert.equal(
    data.getBookshopCatalogBooks(autumn).filter((b) => b.newArrival).length,
    3,
  );
  assert.equal(data.getBookshopCatalogBooks(bon).length, 18);
  assert.equal(data.specialSalePriceYen(1984), 1900);
});

test("empty stock and absent entries are not included in the catalog", async () => {
  const data = await loadCatalogs();
  const catalog = {
    ...data.currentBookshopCatalog,
    stockById: {
      "shinran-shonin-no-shogai": 0,
      "emonogatari-shoshinge": 0,
      "manga-shoshinge-jo": 2,
    },
  };
  assert.deepEqual(
    data.getBookshopCatalogBooks(catalog).map((b) => b.stock),
    [2],
  );
  assert.equal(data.getBookshopStockTotal(catalog), 2);
  assert.equal(
    data.getBookshopStockTotal({ ...catalog, stockById: { a: 0, b: 2 } }),
    2,
  );
});

test("buppu event and prepared notification include curry and the bookshop", async () => {
  const event = await readFile(
    new URL(
      "../src/content/events/2026-11-27-saizu-buppu-houonkou.md",
      import.meta.url,
    ),
    "utf8",
  );
  const notice = await readFile(
    new URL(
      "../src/content/notices/2026-11-17-buppu-houonkou-bookshop.md",
      import.meta.url,
    ),
    "utf8",
  );
  for (const content of [event, notice]) {
    for (const required of [
      "精進カレー",
      "12時30分",
      "50皿",
      "品切れの場合にはご容赦ください",
      "お寺本や",
      "21種類・37冊",
      "../../bookshop/2026-buppu-houonkou/",
    ]) {
      assert.ok(content.includes(required), required);
    }
  }
  const message = await buildNotificationMessage(
    "2026-11-17-buppu-houonkou-bookshop",
    {
      PUBLIC_SITE_URL: "https://dueyama.github.io",
      PUBLIC_BASE_PATH: "/jyousenji-dayori/",
    },
  );
  assert.match(message.title, /精進カレーとお寺本や/);
  for (const required of [
    "11月28日（土）",
    "13時30分",
    "12時30分",
    "50皿",
    "お寺本や",
  ]) {
    assert.ok(message.body.includes(required), required);
  }
  assert.equal(
    message.url,
    "https://dueyama.github.io/jyousenji-dayori/notices/2026-11-17-buppu-houonkou-bookshop/",
  );
});
