let happyDogAudio: HTMLAudioElement | null = null;

export async function playHappyDogSound(): Promise<void> {
  if (typeof window === "undefined") {
    throw new Error("Dog sounds can only play in a browser.");
  }

  happyDogAudio ??= new Audio("/sounds/happy-dog-yip.wav");
  happyDogAudio.loop = false;
  happyDogAudio.currentTime = 0;
  await happyDogAudio.play();
}
