"use client";

import { ReactNode } from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";

export default function ConvexClientProvider({
    children,
}: {
    children: ReactNode;
}) {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    
    // Fallback if not configured for static generation
    if (!url) {
        return <>{children}</>;
    }
    
    const convex = new ConvexReactClient(url);

    return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}
