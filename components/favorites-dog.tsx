import { DogPhotoImage } from "@/components/dog-photo";
import { playfulDogPhoto } from "@/lib/dog-photos";

export function FavoritesDog() {
  return (
    <div className="favorites-dog">
      <DogPhotoImage
        className="favorites-dog-photo"
        photo={playfulDogPhoto}
        sizes="(max-width: 700px) 78px, 112px"
      />
    </div>
  );
}
