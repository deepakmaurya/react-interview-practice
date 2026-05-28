import { useCallback, useEffect, useRef, useState } from "react";

const TOTAL_ITEMS = 60;
const PAGE_SIZE = 10;

function createItems(start, end) {
    return Array.from({ length: end - start }, (_, index) => {
        const id = start + index + 1;

        return {
            id,
            title: `Interview question ${id}`,
            description: `Practice item ${id} loaded by infinite scroll.`,
        };
    });
}

export default function InfiniteScroll() {
    const sentinelRef = useRef(null);
    const [items, setItems] = useState(() => createItems(0, PAGE_SIZE));
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);

    const loadMore = useCallback(() => {
        if (loading || !hasMore) {
            return;
        }

        setLoading(true);

        setTimeout(() => {
            setItems((prevItems) => {
                const start = prevItems.length;
                const end = Math.min(start + PAGE_SIZE, TOTAL_ITEMS);

                if (end >= TOTAL_ITEMS) {
                    setHasMore(false);
                }

                return [...prevItems, ...createItems(start, end)];
            });

            setLoading(false);
        }, 600);
    }, [hasMore, loading]);

    useEffect(() => {
        const sentinel = sentinelRef.current;

        if (!sentinel) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    loadMore();
                }
            },
            { rootMargin: "200px" }
        );

        observer.observe(sentinel);

        return () => observer.disconnect();
    }, [loadMore]);

    return (
        <main className="infinite-scroll-page">
            <h1>Infinite Scroll</h1>

            <div className="infinite-list">
                {items.map((item) => (
                    <article className="infinite-list-item" key={item.id}>
                        <h2>{item.title}</h2>
                        <p>{item.description}</p>
                    </article>
                ))}
            </div>

            <div className="infinite-scroll-status" ref={sentinelRef}>
                {loading && "Loading more..."}
                {!loading && hasMore && "Scroll down to load more"}
                {!loading && !hasMore && "All items loaded"}
            </div>
        </main>
    );
}
