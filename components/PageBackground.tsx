export default function PageBackground() {
  return (
    <>
      <img
        src="https://img.pokemondb.net/sprites/black-white/anim/normal/zekrom.gif"
        alt=""
        aria-hidden="true"
        width={128}
        height={128}
        data-zekrom
        className="pointer-events-none fixed bottom-24 right-4 z-[100] h-20 w-20 object-contain sm:right-8 sm:h-32 sm:w-32 lg:right-12"
        style={{ imageRendering: "pixelated" }}
      />
      <img
        src="https://img.pokemondb.net/sprites/black-white/anim/normal/reshiram.gif"
        alt=""
        aria-hidden="true"
        width={128}
        height={128}
        data-reshiram
        className="page-background-mirrored pointer-events-none fixed bottom-24 left-4 z-[100] h-20 w-20 object-contain sm:left-8 sm:h-32 sm:w-32 lg:left-12"
        style={{ imageRendering: "pixelated" }}
      />
    </>
  );
}
