/**
 * حماية لوحة التحكم: أي طلب على /admin/* من غير جلسة صالحة
 * بيتحوّل لـ /admin/login. التحقق الكامل من إيميل الأدمن
 * بيتم على السيرفر في كل صفحة وكل API route.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { ADMIN_EMAIL } from "@/lib/supabase";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin")) return response;
  if (pathname === "/admin/login") return response;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) {
    // Supabase مش مُعد لسه — رجّع لصفحة الدخول اللي هتوضح ده
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const supabase = createServerClient(url, anon, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  // أي مستخدم مسجّل بإيميل غير إيميل الأدمن مرفوض
  if (user.email !== ADMIN_EMAIL) {
    await supabase.auth.signOut();
    return NextResponse.redirect(new URL("/admin/login?error=forbidden", request.url));
  }
  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
