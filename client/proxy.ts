import { NextResponse } from "next/server";

import { headers } from "next/headers";
import { auth } from "@/libs/auth";

// This function can be marked `async` if using `await` inside
export async function proxy(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }
  //   return NextResponse.redirect(new URL('/home', request.url))
}

export const config = {
  matcher: ["/add-book"],
};
