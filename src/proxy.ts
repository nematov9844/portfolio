import { NextRequest, NextResponse } from "next/server";
const locales = ["uz", "en"];
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return NextResponse.next();
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return NextResponse.next();
  const saved = req.cookies.get("NEXT_LOCALE")?.value;
  const accept = req.headers.get("accept-language")?.toLowerCase() ?? "";
  const guess = saved && locales.includes(saved) ? saved : accept.startsWith("en") ? "en" : "uz";
  const url = req.nextUrl.clone();
  url.pathname = `/${guess}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"] };
