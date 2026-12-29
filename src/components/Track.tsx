"use client";
import { track } from "@/lib/track";
export const TrackLink = ({ event, ...p }: { event: Parameters<typeof track>[0] } & React.ComponentProps<"a">) => <a {...p} onClick={() => track(event)} />;
