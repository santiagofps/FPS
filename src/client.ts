import { Client } from "@notionhq/client";
import dotenv from "dotenv";

dotenv.config();

const NOTION_API_TOKEN = process.env.NOTION_API_TOKEN;
const NOTION_PARENT_PAGE_ID = process.env.NOTION_PARENT_PAGE_ID;

if (!NOTION_API_TOKEN) {
  throw new Error(
    "NOTION_API_TOKEN is not set. Copy .env.example to .env and add your Notion integration token."
  );
}

if (!NOTION_PARENT_PAGE_ID) {
  throw new Error(
    "NOTION_PARENT_PAGE_ID is not set. Copy .env.example to .env and add your blank Notion page ID."
  );
}

export const notion = new Client({ auth: NOTION_API_TOKEN });
export const parentPageId = NOTION_PARENT_PAGE_ID;

/**
 * Delay helper to respect Notion API rate limits (3 req/sec).
 */
export function delay(ms: number = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Log a step with a prefix for easy tracking.
 */
export function log(step: string, detail?: string): void {
  const timestamp = new Date().toISOString().slice(11, 19);
  const msg = detail ? `[${timestamp}] ${step}: ${detail}` : `[${timestamp}] ${step}`;
  console.log(msg);
}
