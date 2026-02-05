import { Container } from "@/components/Container";
import { cn } from "@/lib/utils";

const GridLines = ({ className }: { className?: string }) => (
  <div
    className={cn(
      "inset-0 -z-10 hidden h-full w-full md:block",
      "bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5",
      className,
      // "md:block dark:[--pattern-fg:var(--color-white)]/10",
    )}
  ></div>
);

const page = () => {
  return (
    <main className="min-h-screen">
      <div className="grid min-h-full grid-cols-1 md:grid-cols-[minmax(20px,30px)_1fr_minmax(20px,30px)]">
        <GridLines className="border-r border-neutral-100" />

        <div className="py-4">
          <Container className="flex flex-col gap-2 p-2">
            <Header />

            <div className="mt-12 flex border-y border-y-neutral-200">
              <button className="grow">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="120"
                  height="74"
                  fill="none"
                  viewBox="0 0 120 72"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-data-selected:translate-y-0"
                >
                  …
                </svg>
                <p className="text-sm font-medium tracking-wide uppercase">
                  Templates
                </p>
              </button>
              <button className="grow">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="120"
                  height="74"
                  fill="none"
                  viewBox="0 0 120 72"
                >
                  …
                </svg>
                <p className="text-sm font-medium tracking-wide uppercase">
                  UI Blocks
                </p>
              </button>
              <button className="grow p-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="120"
                  height="74"
                  fill="none"
                  viewBox="0 0 120 72"
                >
                  …
                </svg>
                <p className="text-sm font-medium tracking-wide uppercase">
                  UI Kit
                </p>
              </button>
            </div>
          </Container>
        </div>
        <GridLines className="border-l border-neutral-100" />
      </div>
    </main>
  );
};
export default page;

const Header = () => {
  return (
    <>
      <h1 className="text-xs font-semibold tracking-wide text-pink-600 uppercase">
        ready-made components
      </h1>

      <h2 className="text-3xl font-medium tracking-tighter">
        Move even faster with Tailwind Plus.
      </h2>

      <p className="text-xs text-gray-400">text-base text-gray-950</p>
      <p className="max-w-3xl text-base tracking-tight text-gray-950">
        Tailwind Plus is a collection of beautiful, fully responsive UI
        components, designed and developed by us, the creators of Tailwind CSS.
        It has got hundreds of ready-to-use examples to choose from, and is
        guaranteed to help you find the perfect starting point for what you want
        to build.
      </p>

      <button className="mt-6 cursor-pointer self-start rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-all duration-200 ease-out hover:bg-gray-800">
        Explore Tailwind Plus
      </button>
    </>
  );
};
