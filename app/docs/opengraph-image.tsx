import { ogImage, ogSize } from "@/lib/og";

export const alt = "Freehold docs: guides for every bot";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: "Freehold docs", line: "Install, configure, host and fix every bot." });
}
