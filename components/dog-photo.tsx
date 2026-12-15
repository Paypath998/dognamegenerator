import Image from "next/image";
import type { DogPhoto } from "@/lib/dog-photos";

type DogPhotoImageProps = {
  photo: DogPhoto;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function DogPhotoImage({
  photo,
  className,
  priority = false,
  sizes = "(max-width: 700px) 100vw, 50vw",
}: DogPhotoImageProps) {
  return (
    <Image
      alt={photo.alt}
      className={className}
      height={960}
      priority={priority}
      sizes={sizes}
      src={photo.src}
      width={960}
    />
  );
}
