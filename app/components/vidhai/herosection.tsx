import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto p-6">
      <div className="grid md:grid-cols-2 gap-8 bg-white rounded-3xl shadow-lg p-8">

        <div>
          <h1 className="text-6xl font-bold text-cyan-700">
            VIDHAI
          </h1>

          <h2 className="text-3xl font-semibold mt-3">
            Together We Empower Futures
          </h2>

          <p className="mt-4 text-gray-600">
            Bringing quality education to deserving students.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-cyan-600 text-white px-6 py-3 rounded-full">
              Support Student
            </button>

            <button className="border px-6 py-3 rounded-full">
              Explore Journey
            </button>
          </div>
        </div>

        <div>
          <Image
            src="/hero.jpg"
            alt="hero"
            width={600}
            height={500}
            className="rounded-3xl"
          />
        </div>

      </div>
    </section>
  );
}
