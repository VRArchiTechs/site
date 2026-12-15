import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteChrome";
import { Comparison, display, label, wrap } from "@/components/site/Sections";
import { ProjectViewer } from "@/components/site/ProjectViewer";
import { allWork, findProject, villa } from "@/content/portfolio";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/work_/$slug")({
  loader: ({ params }) => {
    const project = findProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData: p }) =>
    p
      ? seoHead({
          title: p.title + " · " + p.location + " | VR ArchiTechs",
          description: p.summary,
          path: `/work/${p.slug}`,
          image: p.image,
          imageAlt: p.images[0]!.caption,
        })
      : { meta: [{ name: "robots", content: "noindex" }] },
  component: ProjectPage,
});

function ProjectPage() {
  const p = Route.useLoaderData();
  const next = allWork[(allWork.findIndex((x) => x.slug === p.slug) + 1) % allWork.length]!;
  return (
    <SiteLayout>
      <article>
        <div className={wrap + " pt-28 pb-14 md:pt-36 md:pb-20"}>
          <Link to="/work" className={label + " inline-flex items-center gap-2 text-forest"}>
            <ArrowLeft size={16} />
            All work
          </Link>
          <div className="mt-7 mb-8 flex flex-wrap items-end justify-between gap-4">
            <h1 className={display}>{p.title}</h1>
            <p className={label + " pb-1 text-muted-foreground"}>
              {p.location} · {p.year}
            </p>
          </div>
          <img
            src={p.image}
            alt={p.images[0]!.caption}
            width={p.width}
            height={p.height}
            fetchPriority="high"
            className="mx-auto max-h-[76svh] w-full object-contain"
          />
          <div className="mt-9 grid gap-6 md:grid-cols-[1fr_1.35fr] md:gap-14">
            <div>
              <h2 className="text-2xl tracking-tight">{p.type}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p.scope}</p>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed lg:text-xl">{p.summary}</p>
          </div>
        </div>
        {p.slug === villa.slug && <Comparison detail />}
        <ProjectViewer key={p.slug} project={p} />
      </article>
      <div className="bg-forest-deep text-bone">
        <div className={wrap + " flex flex-wrap items-center justify-between gap-10 py-16"}>
          <Link
            to="/contact"
            search={{ project: p.slug }}
            className="inline-flex items-center gap-4 text-3xl tracking-tight md:text-4xl"
          >
            Start a similar project <ArrowUpRight />
          </Link>
          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            className="inline-flex items-center gap-3 border-b pb-2"
          >
            Next · {next.title}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </SiteLayout>
  );
}
