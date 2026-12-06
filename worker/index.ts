/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";

interface Env {
  ASSETS: { fetch(req: Request | string, init?: RequestInit): Promise<Response> };
  DB: { prepare(s: string): unknown; exec(s: string): unknown };
  NEXT_PUBLIC_SUPABASE_URL?: string;
  NEXT_PUBLIC_SUPABASE_ANON_KEY?: string;
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

const CANONICAL_ORIGIN = "https://www.creativextechnology.com";
const PRODUCTION_HOSTS = new Set([
  "www.creativextechnology.com",
  "creativextechnology.com",
  "creativexlab.online",
  "www.creativexlab.online",
]);

const LEGACY_REDIRECTS: Record<string, string> = {
  "/custom-software-development": "/services/custom-software-development",
  "/it-solutions-sri-lanka": "/services",
  "/ai-development-sri-lanka": "/services/ai-automation-agents",
  "/erp-solutions-sri-lanka": "/solutions",
  "/blog/core-web-vitals-ai-discovery": "/blog/technical-seo-ai-software-companies",
};

function getCanonicalRedirect(request: Request, url: URL): Response | null {
  const isInternalOrApi =
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/_next/") ||
    url.pathname.startsWith("/_vinext/") ||
    url.pathname.startsWith("/_env/");

  if (isInternalOrApi) return null;

  const strippedPath =
    url.pathname.length > 1 && url.pathname.endsWith("/")
      ? url.pathname.replace(/\/+$/, "") || "/"
      : url.pathname;

  const legacyTarget = LEGACY_REDIRECTS[strippedPath.toLowerCase()];
  const targetPath = legacyTarget ?? strippedPath;
  const hostname = url.hostname.toLowerCase();
  const isProductionHost = PRODUCTION_HOSTS.has(hostname);

  if (isProductionHost) {
    const forwardedProto = request.headers.get("x-forwarded-proto")?.toLowerCase();
    const isHttp = forwardedProto === "http" || url.protocol === "http:";
    const needsHostCanonical = hostname !== "www.creativextechnology.com";

    if (isHttp || needsHostCanonical || targetPath !== url.pathname) {
      return Response.redirect(`${CANONICAL_ORIGIN}${targetPath}${url.search}`, 301);
    }
    return null;
  }

  if (targetPath !== url.pathname) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: `${targetPath}${url.search}`,
      },
    });
  }

  return null;
}

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    const redirectResponse = getCanonicalRedirect(request, url);
    if (redirectResponse) {
      return redirectResponse;
    }

    if (url.pathname === "/favicon.ico") {
      if (env?.ASSETS && typeof env.ASSETS.fetch === "function") {
        return env.ASSETS.fetch(new Request(new URL("/favicon.svg", request.url)));
      }
      return new Response(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#080808"/><path d="M29 17H20l-9 15 9 15h9l-9-15 9-15Z" fill="#f5f2ee"/><path d="M35 17h9l9 15-9 15h-9l9-15-9-15Z" fill="#ff6427"/><path d="M33 17h-7l-9 15 9 15h7l-9-15 9-15Z" fill="none" stroke="#f5f2ee" stroke-width="3"/><path d="M31 17h7l9 15-9 15h-7l9-15-9-15Z" fill="none" stroke="#ff6427" stroke-width="3"/></svg>`,
        {
          status: 200,
          headers: {
            "Content-Type": "image/svg+xml",
            "Cache-Control": "public, max-age=86400",
          },
        }
      );
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    // Expose Supabase env vars to the client via a config endpoint
    const supabaseUrl =
      env.NEXT_PUBLIC_SUPABASE_URL ||
      env.SUPABASE_URL ||
      globalThis.process?.env?.NEXT_PUBLIC_SUPABASE_URL ||
      "";
    const supabaseAnonKey =
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      env.SUPABASE_ANON_KEY ||
      globalThis.process?.env?.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      "";

    if (url.pathname === "/_env/supabase") {
      return new Response(
        JSON.stringify({
          url: supabaseUrl,
          key: supabaseAnonKey,
        }),
        {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // Inject Cloudflare env vars into process.env for Next.js SSR & API routes
    const workerEnv = env as Env & { RESEND_API_KEY?: string };
    globalThis.process = (globalThis.process || { env: {} }) as NodeJS.Process;
    if (!globalThis.process.env) {
      globalThis.process.env = {} as NodeJS.ProcessEnv;
    }
    if (workerEnv.RESEND_API_KEY) {
      globalThis.process.env.RESEND_API_KEY = workerEnv.RESEND_API_KEY;
    }
    if (supabaseUrl) {
      globalThis.process.env.NEXT_PUBLIC_SUPABASE_URL = supabaseUrl;
    }
    if (supabaseAnonKey) {
      globalThis.process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = supabaseAnonKey;
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
