import Image from "next/image";
import LogoKC from "./assets/logo/logo-kc.svg"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image src={LogoKC} alt="KC Logo" width={200} height={200} priority />
      </main>
    </div>
  );
}
