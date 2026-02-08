import { useModal } from '../../context/ModalContext';

const projects = [
  {
    number: '01',
    title: 'THE SILENT SUITE',
    location: 'Kyoto, Japan',
    description: 'A retreat built around absence. Minimal concrete and raw timber frame a space designed for clarity and calm—where less truly becomes more.',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/0dccab47-16b0-4716-9e1a-b97f124e3031_1600w.webp',
    alt: 'The Silent Suite',
  },
  {
    number: '02',
    title: 'VERDANT VAULT',
    location: 'Berlin, Germany',
    description: 'An industrial shell reimagined with living walls and natural light. Sustainability meets bold geometry in this urban sanctuary.',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/952269bf-60f5-48dc-afce-13953bead1eb_1600w.webp',
    alt: 'Verdant Vault',
  },
  {
    number: '03',
    title: 'EDGE RETREAT',
    location: 'Reykjavik, Iceland',
    description: 'Glass and steel suspended above volcanic terrain. A place where the line between shelter and spectacle disappears.',
    image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/aa5ed4de-1a7e-4bb7-b0ea-1a4c511663df_1600w.webp',
    alt: 'Edge Retreat',
  },
];

function StackSection() {
  const { openProjectModal } = useModal();

  return (
    <section className="stack-section" id="work">
      <div className="text-center mb-20 px-6">
        <div className="text-xs uppercase tracking-widest mb-4 opacity-50">Selected Work</div>
        <h2 className="display text-5xl md:text-7xl">SIGNATURE PROJECTS</h2>
      </div>

      <div className="stack-container">
        {projects.map((project) => (
          <div key={project.number} className="card-item">
            <div className="card-inner">
              <div className="card-content">
                <div>
                  <div className="text-5xl display mb-2 text-[var(--c-bg)] opacity-30">{project.number}</div>
                  <h3 className="text-3xl font-bold">{project.title}</h3>
                  <p className="text-sm mt-4 opacity-70 uppercase tracking-widest">{project.location}</p>
                </div>
                <div className="text-gray-400 font-light">
                  {project.description}
                </div>
                <button
                  type="button"
                  onClick={openProjectModal}
                  className="text-left uppercase tracking-widest text-xs border-b border-white/30 pb-2 w-max hover:text-white transition-colors"
                >
                  View Project
                </button>
              </div>
              <div className="card-img-wrap">
                <img src={project.image} className="card-img object-cover w-full h-auto" alt={project.alt} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StackSection;
