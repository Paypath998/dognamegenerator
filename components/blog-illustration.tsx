import { DogPhotoImage } from "@/components/dog-photo";
import type { DogPhoto } from "@/lib/dog-photos";

type BlogIllustrationProps = {
  caption: string;
  photo: DogPhoto;
};

export function BlogIllustration({ caption, photo }: BlogIllustrationProps) {
  return (
    <figure className="blog-illustration">
      <DogPhotoImage photo={photo} sizes="(max-width: 700px) 100vw, 560px" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
