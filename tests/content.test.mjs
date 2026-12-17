import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { readMarkdownEntry } from "../scripts/content-utils.mjs";
import {
  buildGoogleCalendarEvent,
  diffCalendarEvent,
  parseArgs,
} from "../scripts/calendar-sync.mjs";
import {
  buildOneSignalPayload,
  parseSegments,
} from "../scripts/notification-message.mjs";
import { parseArgs as parseNotificationSendArgs } from "../scripts/notification-send.mjs";

const root = process.cwd();

test("year-end notices preserve the bell time and both daily services", async () => {
  const read = (collection, id) =>
    readMarkdownEntry(
      path.join(root, "src/content", collection, id + ".md"),
      collection,
      root,
    );
  const bell = await read("notices", "2026-12-17-joya-no-kane");
  assert.match(bell.data.summary, /12月31日（木）午後11時24分20秒/);
  const notice = await read("notices", "2026-12-17-goshoki-houonkou");
  const event = await read("events", "2027-01-15-goshoki-houonkou");
  assert.match(
    notice.data.summary,
    /1月15日（金）・16日（土）の両日、午後1時半/,
  );
  assert.ok(notice.body.includes("../../events/" + event.data.id + "/"));
  assert.equal(event.data.dailyStartTime, "13:30");
  assert.match(event.data.summary, /両日とも午後1時半/);
  assert.match(buildGoogleCalendarEvent(event).description, /午後1時半/);
});

test("content validation passes", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-content.mjs"], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, SKIP_DIST_CHECK: "1" },
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("buppu houonkou moves to November 28 without changing its published ID", async () => {
  const entry = await readMarkdownEntry(
    path.join(root, "src/content/events/2026-11-27-saizu-buppu-houonkou.md"),
    "events",
    root,
  );

  assert.equal(entry.data.id, "2026-11-27-saizu-buppu-houonkou");
  assert.equal(entry.slug, entry.data.id);
  assert.equal(entry.data.startAt, "2026-11-28T13:30:00+09:00");
  assert.equal(entry.data.endAt, "2026-11-28T15:30:00+09:00");
  assert.equal(entry.data.allDay, false);
  assert.equal(entry.data.draft, false);
  assert.equal(
    new Intl.DateTimeFormat("ja-JP", {
      weekday: "long",
      timeZone: "Asia/Tokyo",
    }).format(new Date(entry.data.startAt)),
    "土曜日",
  );

  const calendarEvent = buildGoogleCalendarEvent(entry);
  assert.equal(calendarEvent.start.dateTime, entry.data.startAt);
  assert.equal(calendarEvent.end.dateTime, entry.data.endAt);
  assert.equal(
    calendarEvent.extendedProperties.shared.contentId,
    entry.data.id,
  );
});

test("notification preview rejects draft entries", () => {
  const result = spawnSync(
    process.execPath,
    ["scripts/notification-preview.mjs", "sample-obon-notice"],
    {
      cwd: root,
      encoding: "utf8",
    },
  );
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /draft: true/);
});

test("archived notices leave the home page and remain in the notice log", async () => {
  const homePage = await readFile(
    path.join(root, "src/pages/index.astro"),
    "utf8",
  );
  const noticeIndex = await readFile(
    path.join(root, "src/pages/notices/index.astro"),
    "utf8",
  );
  const archivedNoticePaths = [
    "src/content/notices/2026-06-25-bon-houza-speakers.md",
    "src/content/notices/2026-07-19-bon-houza-bookshop.md",
    "src/content/notices/2026-08-28-autumn-houza-bookshop.md",
    "src/content/notices/2026-09-01-autumn-houza-speakers.md",
    "src/content/notices/2026-10-15-saizu-buppu-houonkou-speakers.md",
    "src/content/notices/2026-11-17-buppu-houonkou-bookshop.md",
  ];

  assert.match(homePage, /!data\.draft && !data\.archived/);
  assert.match(noticeIndex, /過去のお知らせ/);
  assert.match(noticeIndex, /notice\.data\.archived/);
  for (const archivedNoticePath of archivedNoticePaths) {
    const content = await readFile(path.join(root, archivedNoticePath), "utf8");
    assert.match(content, /archived: true/);
  }
});

test("official site link falls back when the public environment value is empty", async () => {
  const siteConfig = await readFile(
    path.join(root, "src/config/site.ts"),
    "utf8",
  );

  assert.match(
    siteConfig,
    /PUBLIC_GOOGLE_SITES_URL \|\| `\$\{googleSitesBaseUrl\}\/Home`/,
  );
});

test("manifest has required PWA fields", async () => {
  const manifest = JSON.parse(
    await readFile(path.join(root, "public/manifest.webmanifest"), "utf8"),
  );
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.icons.some((icon) => icon.purpose?.includes("maskable")));
  assert.equal(manifest.start_url, ".");
  assert.equal(manifest.scope, ".");
});

test("notification preview does not send through REST API", async () => {
  const preview = await readFile(
    path.join(root, "scripts/notification-preview.mjs"),
    "utf8",
  );
  const worker = await readFile(
    path.join(root, "public/OneSignalSDKWorker.js"),
    "utf8",
  );
  const updaterWorker = await readFile(
    path.join(root, "public/OneSignalSDKUpdaterWorker.js"),
    "utf8",
  );
  assert.doesNotMatch(preview, /fetch\s*\(/);
  assert.doesNotMatch(preview, /api\.onesignal\.com\/notifications/i);
  assert.match(
    worker,
    /cdn\.onesignal\.com\/sdks\/web\/v16\/OneSignalSDK\.sw\.js/,
  );
  assert.match(
    updaterWorker,
    /cdn\.onesignal\.com\/sdks\/web\/v16\/OneSignalSDK\.sw\.js/,
  );
});

test("notification send builds OneSignal push payload", () => {
  const payload = buildOneSignalPayload(
    {
      id: "2026-06-25-bon-houza-speakers",
      collection: "notices",
      title: "盆法座のご講師が決まりました",
      body: "8月8日の盆法座では、木村智教 師、原田英真 師にご法話いただきます。",
      url: "https://dueyama.github.io/jyousenji-dayori/notices/2026-06-25-bon-houza-speakers/",
    },
    {
      appId: "777c076c-c65b-4695-8058-28e2476c85e9",
      includedSegments: ["Subscribed Users"],
    },
  );

  assert.equal(payload.app_id, "777c076c-c65b-4695-8058-28e2476c85e9");
  assert.equal(payload.target_channel, "push");
  assert.deepEqual(payload.included_segments, ["Subscribed Users"]);
  assert.equal(payload.headings.ja, "盆法座のご講師が決まりました");
  assert.equal(payload.contents.ja.includes("ご法話いただきます"), true);
  assert.equal(payload.data.content_type, "notices");
});

test("houza speaker names use the temple honorific 師", async () => {
  const contentChecks = [
    {
      paths: [
        "src/content/events/2026-08-08-bon-houza.md",
        "src/content/notices/2026-06-25-bon-houza-speakers.md",
      ],
      names: ["木村智教", "原田英真"],
    },
    {
      paths: [
        "src/content/events/2026-10-17-autumn-houza.md",
        "src/content/notices/2026-09-01-autumn-houza-speakers.md",
      ],
      names: ["金安一樹", "石田敬信"],
    },
  ];

  for (const check of contentChecks) {
    for (const contentPath of check.paths) {
      const content = await readFile(path.join(root, contentPath), "utf8");
      for (const name of check.names) {
        assert.equal(content.includes(`${name} 師`), true);
        assert.equal(content.includes(`${name} 氏`), false);
      }
    }
  }
});

test("bookshop public name is お寺本や", async () => {
  const publicNameFiles = [
    "src/pages/index.astro",
    "src/pages/bookshop.astro",
    "src/pages/bookshop/[catalog].astro",
    "src/components/BookshopCatalogPage.astro",
    "src/components/SiteFooter.astro",
    "src/content/events/2026-08-08-bon-houza.md",
    "src/content/events/2026-10-17-autumn-houza.md",
    "src/content/notices/2026-06-25-bon-houza-speakers.md",
    "src/content/notices/2026-07-19-bon-houza-bookshop.md",
    "src/content/notices/2026-08-28-autumn-houza-bookshop.md",
    "src/content/notices/2026-09-01-autumn-houza-speakers.md",
  ];
  const obsoleteNames = ["法座" + "の本屋", "お寺" + "本屋"];

  for (const publicNameFile of publicNameFiles) {
    const content = await readFile(path.join(root, publicNameFile), "utf8");
    for (const obsoleteName of obsoleteNames) {
      assert.equal(content.includes(obsoleteName), false);
    }
  }

  const bookshopPage = await readFile(
    path.join(root, "src/components/BookshopCatalogPage.astro"),
    "utf8",
  );
  assert.match(bookshopPage, /title="お寺本や"/);
  assert.match(bookshopPage, />お寺本や<\/h1>/);
});

test("bookshop keeps Goshoki current and preserves the 2026 catalogs", async () => {
  const data = await readFile(path.join(root, "src/data/bookshop.ts"), "utf8");
  const bonNotice = await readFile(
    path.join(root, "src/content/notices/2026-07-19-bon-houza-bookshop.md"),
    "utf8",
  );
  const autumnNotice = await readFile(
    path.join(root, "src/content/notices/2026-08-28-autumn-houza-bookshop.md"),
    "utf8",
  );

  assert.match(data, /id: "2026-autumn-houza"[\s\S]+id: "2026-bon-houza"/);
  assert.match(
    data,
    /id: "2027-goshoki-houonkou",\s+status: "current"[\s\S]+id: "2026-buppu-houonkou",\s+status: "ended"[\s\S]+id: "2026-autumn-houza",\s+status: "ended"[\s\S]+id: "2026-bon-houza",\s+status: "ended"/,
  );
  assert.match(
    await readFile(
      path.join(root, "src/components/BookshopCatalogPage.astro"),
      "utf8",
    ),
    /item\.status === "ended" \? "（終了）" : ""/,
  );
  assert.match(data, /id: "bukkyo-hyakunin-isshu"/);
  assert.match(data, /id: "okaasan-okawari-arimasenka"/);
  assert.match(data, /id: "shiroki-renge-no-hiraku-toki"/);
  assert.match(bonNotice, /bookshop\/2026-bon-houza\//);
  assert.match(autumnNotice, /21種類・37冊/);
  assert.match(autumnNotice, /bookshop\/2026-autumn-houza\//);
});

test("bookshop preserves the fourth catalog sales record", async () => {
  const data = await readFile(path.join(root, "src/data/bookshop.ts"), "utf8");
  const page = await readFile(
    path.join(root, "src/components/BookshopCatalogPage.astro"),
    "utf8",
  );
  const currentCatalog = data.match(
    /id: "2026-autumn-houza"([\s\S]+?)\n  },\n  {\n    id: "2026-bon-houza"/,
  )?.[1];

  assert.ok(currentCatalog);
  assert.match(currentCatalog, /eventNumber: 4/);
  assert.match(currentCatalog, /cumulativeSoldTotal: 29/);
  assert.match(currentCatalog, /"shinran-shonin-no-shogai": 3/);
  assert.match(currentCatalog, /"jigoku-to-gokuraku": 3/);
  assert.match(
    data,
    /cumulativeSold: catalog\.cumulativeSoldById\?\.\[book\.id\] \?\? 0/,
  );
  assert.match(page, /今回で{catalog\.eventNumber}回目/);
  assert.match(page, /cumulativeSoldTotal/);
  assert.match(page, /冊ご購入いただきました！/);
  assert.match(page, /丸数字は、これまでにご購入いただいた冊数です。/);
  assert.match(page, /class="bookshop-sold-badge"/);
});

test("bookshop notices use a distinct open-book icon", async () => {
  const noticeList = await readFile(
    path.join(root, "src/components/NoticeList.astro"),
    "utf8",
  );
  const icon = await readFile(
    path.join(root, "src/components/Icon.astro"),
    "utf8",
  );

  assert.match(
    noticeList,
    /notice\.data\.category === "お寺本や"[\s\S]+\? "book-open"/,
  );
  assert.match(icon, /"book-open"/);
});

test("notification send parser requires explicit apply for sending", () => {
  assert.deepEqual(
    parseNotificationSendArgs(["2026-06-25-bon-houza-speakers"]),
    {
      apply: false,
      contentId: "2026-06-25-bon-houza-speakers",
      force: false,
      includedSegments: [],
    },
  );
  assert.deepEqual(
    parseNotificationSendArgs([
      "2026-06-25-bon-houza-speakers",
      "--apply",
      "--segment",
      "Subscribed Users",
    ]),
    {
      apply: true,
      contentId: "2026-06-25-bon-houza-speakers",
      force: false,
      includedSegments: ["Subscribed Users"],
    },
  );
  assert.deepEqual(parseSegments("Subscribed Users, Test Users"), [
    "Subscribed Users",
    "Test Users",
  ]);
  assert.throws(() => parseNotificationSendArgs(["--apply"]), /content-id/);
});

test("calendar sync scripts are registered", async () => {
  const packageJson = JSON.parse(
    await readFile(path.join(root, "package.json"), "utf8"),
  );
  assert.equal(
    packageJson.scripts["calendar:preview"],
    "node scripts/calendar-sync.mjs",
  );
  assert.equal(
    packageJson.scripts["calendar:sync"],
    "node scripts/calendar-sync.mjs",
  );
});

test("calendar sync builds managed event payloads", () => {
  const event = buildGoogleCalendarEvent({
    data: {
      id: "2026-08-08-bon-houza",
      title: "盆法座",
      summary: "午前10時から盆法座を行います。",
      startAt: "2026-08-08T10:00:00+09:00",
      endAt: "2026-08-08T12:15:00+09:00",
      allDay: false,
      location: "浄泉寺",
      status: "scheduled",
    },
    body: "勤行の後、法話を二席行います。",
  });

  assert.equal(event.summary, "盆法座");
  assert.deepEqual(event.start, {
    dateTime: "2026-08-08T10:00:00+09:00",
    timeZone: "Asia/Tokyo",
  });
  assert.deepEqual(event.end, {
    dateTime: "2026-08-08T12:15:00+09:00",
    timeZone: "Asia/Tokyo",
  });
  assert.equal(
    event.extendedProperties.shared.contentId,
    "2026-08-08-bon-houza",
  );
  assert.equal(event.extendedProperties.shared.source, "jyousenji-dayori");
  assert.equal(event.extendedProperties.shared.managedBy, "codex");
});

test("calendar sync converts all-day event end to exclusive date", () => {
  const event = buildGoogleCalendarEvent({
    data: {
      id: "2027-01-15-goshoki-houonkou",
      title: "御正忌報恩講",
      summary: "1月15日から16日に御正忌報恩講を予定しています。",
      startAt: "2027-01-15T00:00:00+09:00",
      endAt: "2027-01-16T23:59:00+09:00",
      allDay: true,
      location: "浄泉寺",
      status: "scheduled",
    },
    body: "時間は後日設定します。",
  });

  assert.deepEqual(event.start, { date: "2027-01-15" });
  assert.deepEqual(event.end, { date: "2027-01-17" });
});

test("calendar sync diffs changed calendar event fields", () => {
  const desired = buildGoogleCalendarEvent({
    data: {
      id: "2026-08-08-bon-houza",
      title: "盆法座",
      summary: "午前10時から盆法座を行います。",
      startAt: "2026-08-08T10:00:00+09:00",
      endAt: "2026-08-08T12:15:00+09:00",
      allDay: false,
      location: "浄泉寺",
      status: "scheduled",
    },
    body: "勤行の後、法話を二席行います。",
  });
  const existing = {
    summary: "盆法座",
    description: "講師などの詳細は未定です。",
    location: "浄泉寺",
    start: { dateTime: "2026-08-08T10:00:00+09:00" },
    end: { dateTime: "2026-08-08T12:00:00+09:00" },
  };

  assert.deepEqual(
    diffCalendarEvent(desired, existing).map((diff) => diff.field),
    ["description", "end"],
  );
});

test("calendar sync argument parser requires explicit apply", () => {
  assert.deepEqual(parseArgs([]), { apply: false, contentId: "" });
  assert.deepEqual(parseArgs(["--apply", "--id", "2026-08-08-bon-houza"]), {
    apply: true,
    contentId: "2026-08-08-bon-houza",
  });
  assert.throws(() => parseArgs(["--id"]), /content id/);
});
