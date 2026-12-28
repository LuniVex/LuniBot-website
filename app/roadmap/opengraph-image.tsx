import { ogImage, ogSize } from "@/lib/og";

export const alt = "Freehold roadmap: bots in testing, planned bots and planned updates";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: "Roadmap", line: "What we're testing, which bots come next, and what will change in the ones already out." });
}
