import Image from "next/image";
import { Camera, Images } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

type ProjectPhoto = {
  src: string;
  width: number;
  height: number;
};

type ProjectAlbum = {
  eyebrow: string;
  title: string;
  description: string;
  photos: ProjectPhoto[];
};

const projects: ProjectAlbum[] = [
  {
    eyebrow: "Proiect 01",
    title: "Montaj și finisaje instalații sanitare",
    description: "Fotografii reale dintr-o lucrare executată curat, cu atenție la racorduri și detalii.",
    photos: [
      { src: "/images/projects/project-1/project-1-01.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-1/project-1-02.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-1/project-1-03.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-1/project-1-04.jpg", width: 1536, height: 2048 },
      { src: "/images/projects/project-1/project-1-05.jpg", width: 1536, height: 2048 },
      { src: "/images/projects/project-1/project-1-06.jpg", width: 1536, height: 2048 }
    ]
  },
  {
    eyebrow: "Proiect 02",
    title: "Instalație sanitară completă",
    description: "Trasee, racorduri și montaj pregătite pentru o lucrare solidă și ușor de verificat.",
    photos: [
      { src: "/images/projects/project-2/project-2-01.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-2/project-2-02.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-2/project-2-03.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-2/project-2-04.jpg", width: 1536, height: 2048 },
      { src: "/images/projects/project-2/project-2-05.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-2/project-2-06.jpg", width: 1536, height: 2048 },
      { src: "/images/projects/project-2/project-2-07.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-2/project-2-08.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-2/project-2-09.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-2/project-2-10.jpg", width: 1536, height: 2048 },
      { src: "/images/projects/project-2/project-2-11.jpg", width: 2048, height: 1536 }
    ]
  },
  {
    eyebrow: "Proiect 03",
    title: "Reparații, racorduri și montaj sanitar",
    description: "Intervenție documentată pas cu pas, cu imagini clare din zona de lucru.",
    photos: [
      { src: "/images/projects/project-3/project-3-01.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-3/project-3-02.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-3/project-3-03.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-3/project-3-04.jpg", width: 1536, height: 2048 },
      { src: "/images/projects/project-3/project-3-05.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-3/project-3-06.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-3/project-3-07.jpg", width: 1536, height: 2048 },
      { src: "/images/projects/project-3/project-3-08.jpg", width: 2048, height: 1536 },
      { src: "/images/projects/project-3/project-3-09.jpg", width: 2048, height: 1536 }
    ]
  }
];

const photoCount = projects.reduce((total, project) => total + project.photos.length, 0);

export function Gallery() {
  return (
    <section id="galerie" className="bg-white py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Galerie foto"
          title="Lucrări reale de instalații sanitare în Reșița."
          text="Portofoliu cu proiecte executate, organizat pe lucrări ca vizitatorii să vadă clar calitatea montajului."
        />

        <Reveal className="mb-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-5">
            <Images className="h-7 w-7 text-blue-600" aria-hidden="true" />
            <p className="mt-3 text-3xl font-black text-slate-950">{projects.length}</p>
            <p className="text-sm font-bold text-slate-500">proiecte prezentate</p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-5">
            <Camera className="h-7 w-7 text-blue-600" aria-hidden="true" />
            <p className="mt-3 text-3xl font-black text-slate-950">{photoCount}</p>
            <p className="text-sm font-bold text-slate-500">fotografii reale</p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-sm font-black text-white">
              R
            </span>
            <p className="mt-3 text-3xl font-black text-slate-950">Reșița</p>
            <p className="text-sm font-bold text-slate-500">zonă de intervenție</p>
          </div>
        </Reveal>

        <div className="space-y-14">
          {projects.map((project, projectIndex) => (
            <Reveal key={project.title} delay={projectIndex * 0.05}>
              <article className="border-t border-slate-200 pt-8">
                <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-3xl">
                    <span className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
                      {project.eyebrow}
                    </span>
                    <h3 className="mt-2 text-2xl font-black tracking-normal text-slate-950 sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
                  </div>
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-700 shadow-sm">
                    <Camera className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    {project.photos.length} poze
                  </div>
                </div>

                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                  {project.photos.map((photo, photoIndex) => (
                    <a
                      key={photo.src}
                      href={photo.src}
                      target="_blank"
                      rel="noreferrer"
                      className="group mb-4 block break-inside-avoid overflow-hidden rounded-lg border border-slate-100 bg-slate-100 shadow-soft"
                      aria-label={`${project.title} - fotografia ${photoIndex + 1}`}
                    >
                      <Image
                        src={photo.src}
                        alt={`${project.title} - fotografia ${photoIndex + 1}`}
                        width={photo.width}
                        height={photo.height}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                        className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                      />
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
