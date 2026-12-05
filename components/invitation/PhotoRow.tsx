import Image from "next/image";

export function PhotoRow({ photos }: { photos: string[] }) {
  return (
    <div className="iv-swipe iv-photos rv" style={{ "--d": 2 } as React.CSSProperties}>
      {photos.map((file, i) => (
        <figure key={file} className="iv-photo">
          <Image
            src={`/invitation/prewedding/${file}`}
            alt={`Pre-wedding photo ${i + 1}`}
            fill
            sizes="(max-width: 480px) 70vw, 300px"
            style={{ objectFit: "cover" }}
          />
        </figure>
      ))}
    </div>
  );
}
