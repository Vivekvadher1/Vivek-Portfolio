/** A slow, endless row of technology names with soft faded edges. Pauses on hover. */
export function TechMarquee({ items }: { items: string[] }) {
    const loop = [...items, ...items, ...items, ...items];
    return (
        <div className="mo-marquee" role="img" aria-label={`Technologies: ${items.join(", ")}`}>
            <div className="mo-marquee-track" aria-hidden="true">
                {loop.map((item, i) => (
                    <span key={i}>
                        {item}
                        <i />
                    </span>
                ))}
            </div>
        </div>
    );
}
