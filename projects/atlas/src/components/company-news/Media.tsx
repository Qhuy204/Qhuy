export default function Media() {
  return (
    <section id="media" className="scroll-mt-40 bg-surface py-24 md:py-32">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brand">Brand Film</p>
            <h2 className="h-section mt-4 whitespace-pre-line">Atlas in 40 seconds</h2>
            <p className="mt-5 max-w-4xl whitespace-pre-line text-[17px] leading-relaxed text-muted">
              {"Cities run on data.\nAtlas makes it visible."}
            </p>
          </div>
        </div>
        <video
          id="brand-film"
          className="mt-10 aspect-video w-full rounded-[24px] bg-navy"
          src="/media/atlas/brand.mp4"
          poster="/media/atlas/brand-poster.jpg"
          controls
          playsInline
          preload="metadata"
        ></video>
      </div>
    </section>
  );
}
