import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RoomDetailContent } from "./RoomDetailContent";
import { rooms, getRoomBySlug } from "@/lib/roomData";

// Generate static paths for all rooms
export function generateStaticParams() {
    return rooms.map((room) => ({
        slug: room.slug,
    }));
}

// Generate metadata for each room
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const room = getRoomBySlug(slug);
    if (!room) return { title: "Room Not Found" };

    return {
        title: `${room.name} | Meru Garden Lodge — ${room.priceLabel}`,
        description: room.description[0],
        openGraph: {
            title: `${room.name} | Meru Garden Lodge`,
            description: room.tagline,
            images: [{ url: room.heroImage, width: 1200, height: 630, alt: room.name }],
        },
    };
}

export default async function RoomDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const room = getRoomBySlug(slug);

    if (!room) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white overflow-x-hidden">
            <Header />
            <RoomDetailContent room={room} />
            <Footer />
        </main>
    );
}
