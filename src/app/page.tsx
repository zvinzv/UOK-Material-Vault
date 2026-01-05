import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Cog,
  GalleryHorizontalEnd,
  HardHat,
  LucideIcon,
  Omega,
  Split,
  Zap,
} from "lucide-react";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import Link from "next/link";
import Limit from "./_components/limit";
import { Suspense } from "react";
import PaginationSection from "./_components/pagination";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { FlipWords } from "@/components/ui/flip-words";
type TSubject = {
  Icon: LucideIcon;
  name: string;
  shortName: string;
  description: string;
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    limit?: string | string[];
    page?: string | string[];
  }>;
}) {
  const filters = await searchParams;
  const Subjects: TSubject[] = [
    {
      Icon: Zap,
      name: "Electric Circuit",
      shortName: "Electric CCT.",
      description: "",
    },
    {
      Icon: Cog,
      name: "Mechanical Engineering",
      shortName: "Mechanical Eng.",
      description: "",
    },
    {
      Icon: Omega,
      name: "Physical Electronics",
      shortName: "Physical Elec.",
      description: "",
    },
    {
      Icon: HardHat,
      name: "Workshop",
      shortName: "Workshop",
      description: "",
    },
    {
      Icon: Split,
      name: "Laboratory",
      shortName: "Laboratory",
      description: "",
    },
  ];
  const data = [...Array(100).keys()].map((i) => ({
    id: i + 1,
  }));
  const limit =
    typeof filters.limit === "string" ? parseInt(filters.limit) : 10;
  const page = typeof filters.page === "string" ? parseInt(filters.page) : 1;
  const viewData = data.slice((page - 1) * limit, limit * page);
  return (
    <div className="flex flex-col min-h-screen items-center justify-center">
      <header className="text-center uppercase mt-16 mb-12">
        <h1 className="text-3xl sm:text-5xl font-bold">University of Kufa</h1>
        <h2 className="text-xl sm:text-3xl font-light text-muted-foreground ">
          Faculty of Engineering
        </h2>
      </header>
      <main className="grow w-full mt-4 sm:mt-16 mb-16">
        <div>
          <h1 className="relative clip-path-[inset(0)] text-2xl sm:text-4xl capitalize font-bold  text-left ">
            Material
            <FlipWords
              className="capitalize dark:text-primary"
              words={["repository", "Vault", "Assets"]}
            />
          </h1>

          <h1 className="text-md sm:text-xl text-muted-foreground font-bold text-left ">
            1st Stage - 1st Semester
          </h1>
        </div>
        <div className="fixed w-96 opacity-20 scale-[2] -z-20 h-32 blur-3xl bg-blue-400 rounded-full"></div>
        <div className="fixed w-96 opacity-10 top-40  -z-20 right-50 scale-[2] h-32 blur-3xl bg-purple-400 rounded-full"></div>
        <Tabs defaultValue={"all"} className="mb-6">
          <div className="mt-6 mb-2 flex flex-wrap justify-between gap-2 items-center">
            <TabsList className="flex-wrap bg-transparent border h-fit">
              <TabsTrigger value="all">
                <GalleryHorizontalEnd className="size-6 sm:size-4" />
                <span className="text-lg sm:text-base">All</span>
              </TabsTrigger>
              {Subjects.map(({ Icon, name }, index) => (
                <TabsTrigger
                  key={index + name}
                  value={name.toLowerCase()}
                  className="aspect-square sm:aspect-auto"
                >
                  <Icon className="size-6 sm:size-4" />
                  <span className="hidden sm:inline">{name}</span>
                </TabsTrigger>
              ))}
            </TabsList>
            <div className="flex gap-4 grow flex-wrap justify-between lg:justify-start xl:justify-end">
              <Suspense fallback={<h1>Loading limit...</h1>}>
                <Limit numberOfItems={data.length} />
              </Suspense>
              <Suspense fallback={<h1>Loading Pagination...</h1>}>
                <PaginationSection numberOfItems={data.length} />
              </Suspense>
            </div>
          </div>
          <TabsContent value="all" className="flex flex-wrap gap-4">
            {viewData.map((data, index) => (
              <Card
                key={index}
                className="bg-background/5 backdrop-blur-3xl grow"
              >
                <CardContent className="relative overflow-hidden">
                  <h1
                    id={"hi"}
                    className="max-w-3/2 text-blue-300 mask-[linear-gradient(to_bottom,transparent_0%,black_45%,black_55%,transparent_100%)]
  [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_45%,black_55%,transparent_100%)] absolute -top-10 leading-40 text-right right-0 text-[10rem] opacity-5 font-bold capitalize"
                  >
                    Kinetics & Kinematics
                  </h1>
                  <div className="flex flex-wrap flex-row gap-6 relative z-10">
                    <section className="grow lg:grow-0">
                      <Skeleton className="h-52 min-w-52 w-full lg:size-64 rounded-2xl" />
                    </section>
                    <section className="grow flex flex-col lg:my-4">
                      <h1 className="text-3xl sm:text-4xl font-bold capitalize">
                        Kinetics & Kinematics
                      </h1>
                      <h1 className="text-lg sm:text-2xl font-light text-muted-foreground mb-4 capitalize">
                        Mechanical Eng. - lecture No. {data.id}
                      </h1>
                      <h1 className="text-muted-foreground font-light">
                        Date of lecture:{" "}
                        <span dir="rtl">
                          {new Date().toLocaleDateString("ar-uk", {
                            year: "numeric",
                            month: "2-digit",
                            day: "numeric",
                          })}
                        </span>
                        ,{" "}
                        {new Date().toLocaleDateString("en-us", {
                          weekday: "long",
                        })}
                      </h1>
                      <h1 className="text-muted-foreground font-light">
                        No. of photos:
                        <span className="inline-block -mb-1 ml-1">
                          <Skeleton className="size-4 rounded-[3px]" />
                        </span>
                      </h1>
                      <h1 className="text-muted-foreground font-light mb-4">
                        No. of chapter:{" "}
                        <span className="inline-block -mb-1 ml-1">
                          <Skeleton className="size-4 rounded-[3px]" />
                        </span>
                      </h1>
                      <Link href={"/"} className="w-full mt-auto z-20">
                        <Button variant="default" className="w-full">
                          View Lecture
                        </Button>
                      </Link>
                    </section>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
          {Subjects.map(({ Icon, name }, index) => (
            <TabsContent key={index + name} value={name.toLowerCase()}>
              <Empty className="border border-dashed">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Icon />
                  </EmptyMedia>
                  <EmptyTitle>{name}</EmptyTitle>
                  <EmptyDescription>
                    No materials available for this category yet.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}
