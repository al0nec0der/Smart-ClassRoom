import { clerkMiddleware } from "@clerk/nextjs/server";

// Export the middleware function with configuration for public routes
export default clerkMiddleware((auth, req) => {
  // Protect all routes by default
  if (!req.nextUrl.pathname.startsWith('/login') && !req.nextUrl.pathname.startsWith('/register')) {
    auth().protect();
  }
});

// Configuration for the middleware matcher
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
