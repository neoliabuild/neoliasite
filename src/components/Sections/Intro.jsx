import SplitText from '../UI/SplitText';

function Intro() {
  return (
    <section className="py-32 px-6 md:px-20 grid md:grid-cols-2 gap-16 max-w-[1800px] mx-auto bg-[var(--c-bg)]" id="about">
      <div>
        <h2 className="display text-4xl md:text-5xl leading-tight">
          <SplitText className="split-animate">Craft over</SplitText>
          <br />
          <span className="text-[var(--c-accent)]">
            <SplitText className="split-animate">compromise.</SplitText>
          </span>
        </h2>
      </div>
      <div className="text-xl font-light leading-relaxed text-gray-700">
        <p className="mb-8">
          <SplitText className="split-animate">
            NEOLIA exists at the intersection of intention and elegance. We create spaces and experiences that feel both timeless and unmistakably now—where every detail earns its place.
          </SplitText>
        </p>
        <div className="h-px w-full bg-black/10 my-8"></div>
        <div className="flex gap-12 text-sm uppercase tracking-widest">
          <div><SplitText className="split-animate">Est. 2024</SplitText></div>
          <div><SplitText className="split-animate">New York / Milan</SplitText></div>
        </div>
      </div>
    </section>
  );
}

export default Intro;
