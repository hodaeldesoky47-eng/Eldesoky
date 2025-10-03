import dynamic from 'next/dynamic';
import Head from 'next/head';

const Landing3D = dynamic(() => import('../src/components/Landing3D'), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>Space Biology Knowledge Engine</title>
        <meta name="theme-color" content="#0b1021" />
      </Head>
      <main className="min-h-screen bg-space text-white">
        <section className="h-[80vh]">
          <Landing3D />
        </section>
        <section className="p-8 max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <a className="bg-cosmic p-6 rounded-lg" href="/explorer">Knowledge Explorer</a>
          <a className="bg-cosmic p-6 rounded-lg" href="/simulator">Experiment Simulator</a>
        </section>
      </main>
    </>
  );
}



