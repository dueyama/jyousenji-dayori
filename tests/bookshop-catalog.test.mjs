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
  const current = data.bookshopCatalogs.find(
    (c) => c.id === "2026-buppu-houonkou",
  );
  const autumn = data.bookshopCatalogs.find(
    (c) => c.id === "2026-autumn-houza",
  );
  const bon = data.bookshopCatalogs.find((c) => c.id === "2026-bon-houza");
  assert.equal(current.id, "2026-buppu-houonkou");
  assert.equal(current.status, "ended");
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

test("Goshoki catalog resets stock and sales to the January selection", async () => {
  const data = await loadCatalogs();
  const catalog = data.currentBookshopCatalog;
  const books = data.getBookshopCatalogBooks(catalog);
  const event = await readFile(
    new URL(
      "../src/content/events/2027-01-15-goshoki-houonkou.md",
      import.meta.url,
    ),
    "utf8",
  );
  assert.equal(catalog.id, "2027-goshoki-houonkou");
  assert.equal(catalog.status, "current");
  assert.equal(catalog.eventId, "2027-01-15-goshoki-houonkou");
  assert.ok(event.includes(`startAt: "${catalog.eventStartAt}"`));
  assert.ok(event.includes(`endAt: "${catalog.eventEndAt}"`));
  assert.match(event, /\.\.\/\.\.\/bookshop\/2027-goshoki-houonkou\//);
  assert.equal(catalog.stockUnit, "点");
  assert.equal(books.length, 15);
  assert.equal(data.getBookshopStockTotal(catalog), 30);
  assert.ok(
    books.every(
      (book) =>
        book.stock === 2 &&
        book.coverImage &&
        book.cumulativeSold === 0 &&
        !book.newArrival,
    ),
  );
  assert.equal(catalog.cumulativeSoldTotal, undefined);
  assert.equal(catalog.eventNumber, undefined);
  assert.deepEqual(
    books.map((book) => book.productUrl.split("/").at(-1)),
    [
      "b523922.html",
      "b523923.html",
      "b523924.html",
      "b523533.html",
      "b523534.html",
      "b680645.html",
      "b623821.html",
      "b523811.html",
      "b524056.html",
      "b586984.html",
      "b605221.html",
      "b623840.html",
      "b532007.html",
      "b590675.html",
      "b588932.html",
    ],
  );
  const postcards = books.find((book) => book.id === "okagesama-postcards");
  assert.equal(postcards.genre, "絵はがき");
  assert.equal(data.specialSalePriceYen(postcards.regularPriceYen), 300);
});

test("Goshoki notice links to its fixed catalog and previews the current selection", async () => {
  const id = "2026-12-10-goshoki-houonkou-bookshop";
  const notice = await readFile(
    new URL(`../src/content/notices/${id}.md`, import.meta.url),
    "utf8",
  );
  assert.match(notice, /\.\.\/\.\.\/bookshop\/2027-goshoki-houonkou\//);
  const message = await buildNotificationMessage(id, {
    PUBLIC_SITE_URL: "https://dueyama.github.io",
    PUBLIC_BASE_PATH: "/jyousenji-dayori/",
  });
  assert.match(message.title, /御正忌報恩講.*お寺本や/);
  assert.match(message.body, /15種類・30点/);
  assert.equal(
    message.url,
    `https://dueyama.github.io/jyousenji-dayori/notices/${id}/`,
  );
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
