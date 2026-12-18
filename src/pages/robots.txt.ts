import type { APIRoute } from "astro";
import { site } from "../config/site";
export const GET: APIRoute = ({ site: origin }) =>
  new Response(
    `User-agent: *\nDisallow:\n${!site.demo && origin ? `Sitemap: ${new URL("/sitemap.xml", origin)}\n` : ""}`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
