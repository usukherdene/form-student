import Link from "next/link";
import Image from "next/image";
import { RegisterForm } from "@/components/register/form/RegisterForm";
import { Footer } from "@/components/Footer";
import MoltenMetal from "@/components/animated/MoltenMetal";
import TechText from "@/components/animated/TechText";
import GlassSurface from "@/components/animated/GlassSurface";
import BlobCursor from "@/components/animated/BlobCursor";

const headline = "Every great story\nbegins with a name.\nLet this be the start\nof yours.";
 
const Home = () => {
  return (
    <div className="isolate mx-auto flex min-h-dvh w-full max-w-[86rem] flex-col px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
<div style={{ width: '100%', height: '100vh', position: 'absolute' }} className="left-0">
  <MoltenMetal
          colors={["#7c3aed", "#ec4899"]}
          coreColor="#FFFFFF"
          speed={0.35}
          scale={10}
          detail={3}
          glow={1.6}
          thickness={1}
          haze={0.75}
          mouseInteraction
          flareOnClick
          lightMode={false}
          swirl={1}
          turbulence={0.2}
          brightness={1.3}
          colorMode="molten"
          rotation={0}
          offsetX={0}
          offsetY={0}
          grain={0.05}
          opacity={1}
          drift={0.3}
          intro
          mouseStrength={0.5}
          paused={false} style={undefined}/>
</div>
<div style={{ position: 'absolute', height: '100vh' }} className="width-100vw z-0">
  <BlobCursor material="chrome"
        color="#612bbd"
        blend="normal"
        size={34}
        morph={0}
        morphSpeed={0.4}
        depth={1}
        trail={16}
        lag={0.55}
        goo={1}
        stretch={0.6}
        wobble={1}
        drip={0}
        shine={1}
        splash
        splashCount={6}
        splashSpeed={0.5}
        splashSize={0.5}
        splashGravity={0}
        regrow={0.5}
        shadow={false}
        hideCursor style={undefined}/>
</div>
      <header className="relative z-1 flex items-center border-b border-[#cab0ef24] py-2 lg:py-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <span className="grid text-[#211030] bg-[#c5a6ff] rounded-xl size-8 place-items-center">
            <Image src="/icon.svg" alt="" width={32} height={32} />
          </span>
          Astra
        </Link>
      </header>

      <main className="mx-auto grid min-h-0 w-full max-w-[38rem] flex-1 grid-cols-1 content-center gap-2 py-3 sm:py-5 lg:max-w-[76rem] lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-8 xl:gap-20">
        <section className="relative z-10 min-w-0">
          <h1 className="h-48 w-full text-[#faf5ff] sm:h-56 md:h-64 lg:h-80 xl:h-96 2xl:h-112">
            <TechText
              align="left"
              intro="type"
              fontSize={88}
              sweep={false}
              labels={false}
              text={headline}
              fontWeight={500}
              introDuration={2.8}
              accentColor="#e6baff"
              letterSpacing={-0.045}
              fontFamily="Georgia, serif"
            />
          </h1>
          <p className="mx-[5%] mt-2 hidden max-w-[31ch] leading-relaxed text-[#cfc2df] lg:block">
            Create your Astra profile in three steps. Your progress is saved each time you select Continue.
          </p>
        </section>

        <div className="flex min-w-0 flex-col justify-center">
          <GlassSurface width="100%" height="auto" contentClassName="h-auto! flex-col items-stretch! p-0!">
            <RegisterForm />
          </GlassSurface>
        </div>
      </main>

      <Footer year={new Date().getFullYear()} />
    </div>
  );
};

export default Home;
