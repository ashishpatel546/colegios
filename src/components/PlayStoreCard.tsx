"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "react-qr-code";

import GooglePlayBadge from "@/components/GooglePlayBadge";
import { demoApp, playStoreUrl, site } from "@/lib/site";

type Device = "android" | "iphone" | "other";

/**
 * The install card on /app: the Google Play badge, and on a computer a QR code
 * that opens the listing on the phone. `?school=<id>` comes from a school
 * portal's "Get app" link and shows the school ID the app asks for at sign-in.
 */
export default function PlayStoreCard() {
  const [school, setSchool] = useState("");
  const [device, setDevice] = useState<Device>("other");

  useEffect(() => {
    const id = (new URLSearchParams(window.location.search).get("school") ?? "").toLowerCase();
    const ua = navigator.userAgent;
    queueMicrotask(() => {
      if (/^[a-z0-9-]{1,40}$/.test(id)) setSchool(id);
      setDevice(/android/i.test(ua) ? "android" : /iphone|ipad|ipod/i.test(ua) ? "iphone" : "other");
    });
  }, []);

  return (
    <div className="card p-6 sm:p-8">
      <div className="flex items-center gap-4">
        <Image
          src={demoApp.icon}
          alt=""
          width={64}
          height={64}
          className="h-16 w-16 shrink-0 rounded-[1.1rem] shadow-soft ring-1 ring-line"
        />
        <div className="min-w-0">
          <h2 className="font-display text-xl font-bold">{demoApp.name}</h2>
          <p className="text-sm text-ink-500">{site.company}</p>
          <p className="mt-0.5 text-sm text-ink-500">Free · {demoApp.requires}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-6" aria-live="polite">
        {device === "iphone" ? (
          <p className="text-[0.9375rem] leading-relaxed text-ink-500">
            On iPhone, Colegios works as a web app (PWA): open the school portal in Safari, tap
            Share, then Add to Home Screen, and it opens full screen like an app. The iPhone app
            is not on the App Store yet; it is coming soon.
          </p>
        ) : (
          <GooglePlayBadge placement="app-page" height={72} className="self-start -ml-2" />
        )}

        {device === "other" && (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-line bg-ground p-5 sm:flex-row sm:items-center">
            <div className="shrink-0 rounded-xl bg-white p-3">
              <QRCode
                value={playStoreUrl("app-page-qr")}
                size={128}
                aria-label={`QR code for ${demoApp.name} on Google Play`}
              />
            </div>
            <p className="text-[0.9375rem] leading-relaxed text-ink-500">
              Scan this with your Android phone&apos;s camera to open Google Play there. Or click
              the badge and, signed in to Google Play with the phone&apos;s Google account, install
              it on the phone from this computer.
            </p>
          </div>
        )}

        {school && (
          <p className="text-[0.9375rem] text-ink-500">
            At sign-in, enter your school ID:{" "}
            <span className="rounded-lg bg-brand-50 px-2.5 py-1 font-mono font-semibold text-brand-700">
              {school}
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
