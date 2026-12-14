"use client";

import { useEffect, useState } from "react";
import QRCode from "react-qr-code";
import { Download, Smartphone } from "lucide-react";

import { site } from "@/lib/site";

/**
 * The app is not in a store: sms-school-app `scripts/release.sh` publishes
 * each build to this S3 bucket with a version file per channel. The test
 * build (it opens the test portals, *.test.colegios.in) is on /app/test, and
 * on /app?test for links already shared.
 * `?school=<id>` comes from a school portal's link and shows the school ID
 * the app asks for on first open.
 */
const DOWNLOADS = "https://colegios-app-downloads.s3.ap-south-1.amazonaws.com/school-app/";

type Release = { versionName: string; apk: string; size: number };
type Device = "android" | "iphone" | "other";

export default function AppDownload({ testBuild = false }: { testBuild?: boolean }) {
  const [test, setTest] = useState(testBuild);
  const [school, setSchool] = useState("");
  const [device, setDevice] = useState<Device>("other");
  // undefined while loading, null when nothing is published yet.
  const [release, setRelease] = useState<Release | null | undefined>(undefined);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isTest = testBuild || params.has("test");
    const id = (params.get("school") ?? "").toLowerCase();
    const ua = navigator.userAgent;
    queueMicrotask(() => {
      setTest(isTest);
      if (/^[a-z0-9-]{1,40}$/.test(id)) setSchool(id);
      setDevice(/android/i.test(ua) ? "android" : /iphone|ipad|ipod/i.test(ua) ? "iphone" : "other");
    });
    const url = `${DOWNLOADS}${isTest ? "app-test" : "app"}.json`;
    fetch(url, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: Release | null) => setRelease(j ? { ...j, apk: new URL(j.apk, url).toString() } : null))
      .catch(() => setRelease(null));
  }, [testBuild]);

  const pageUrl = `${site.url}/app${test ? "/test" : ""}${school ? `?school=${school}` : ""}`;
  const label = release
    ? `Download · ${release.versionName} · ${(release.size / 1_048_576).toFixed(1)} MB`
    : "";

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
          <Smartphone size={20} aria-hidden />
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-xl font-bold">
            Colegios for Android{test ? " (test build)" : ""}
          </h2>
          <p className="text-sm text-ink-500">Android 8 and later</p>
        </div>
      </div>

      <div className="mt-6" aria-live="polite">
        {release === undefined ? (
          <div className="h-12 animate-pulse rounded-full bg-brand-50" />
        ) : release === null ? (
          <p className="text-[0.9375rem] leading-relaxed text-ink-500">
            The app is coming soon. Until then, use your school&apos;s portal in the phone&apos;s
            browser.
          </p>
        ) : device === "iphone" ? (
          <p className="text-[0.9375rem] leading-relaxed text-ink-500">
            The app is for Android phones. On an iPhone, open your school&apos;s portal in
            Safari, tap Share, then Add to Home Screen.
          </p>
        ) : (
          <div className="flex flex-col gap-6">
            {device === "other" && (
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-ground p-5 sm:flex-row sm:items-center">
                <div className="shrink-0 rounded-xl bg-white p-3">
                  <QRCode value={pageUrl} size={128} aria-label="QR code for this page" />
                </div>
                <p className="text-[0.9375rem] leading-relaxed text-ink-500">
                  Scan this with your Android phone&apos;s camera to open this page there, or
                  download the file below and send it to the phone.
                </p>
              </div>
            )}
            <a
              href={release.apk}
              download
              className={`btn ${device === "android" ? "btn-primary" : "btn-quiet"} w-full`}
            >
              <Download size={18} aria-hidden />
              {label}
            </a>
            {school && (
              <p className="text-center text-[0.9375rem] text-ink-500">
                After installing, enter your school ID:{" "}
                <span className="rounded-lg bg-brand-50 px-2.5 py-1 font-mono font-semibold text-brand-700">
                  {school}
                </span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
