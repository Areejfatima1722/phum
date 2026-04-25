export default function Home() {
  return (
    <main className="font-sans">

      {/* Header */}
      <header className="flex justify-between p-5 bg-black text-white">
        <h1 className="text-xl font-bold">MyPortfolio</h1>
        <nav className="space-x-4">
          <button>Home</button>
          <button>About</button>
          <button>Contact</button>
        </nav>
      </header>

      {/* Hero */}
      <section className="p-10 text-center">
        <h2 className="text-4xl font-bold">Hi, I'm Developer 👋</h2>
        <p className="text-gray-600 mt-2">
          I build modern web apps
        </p>
        <img src="/img1.jpg" className="mx-auto mt-6 w-60 rounded" />
      </section>

      {/* About */}
      <section className="p-10 bg-gray-100">
        <h2 className="text-2xl font-semibold">About Me</h2>
        <p className="mt-2 text-gray-600">
          Passionate Next.js developer.
        </p>
      </section>

      {/* Contact */}
      <section className="p-10">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <input placeholder="Email" className="border p-2 block mt-4"/>
        <button className="mt-2 bg-blue-500 text-white px-4 py-2">
          Send
        </button>
      </section>

      {/* Footer */}
      <footer className="p-5 bg-black text-white text-center">
        © 2026 MyPortfolio
      </footer>

    </main>
  );
}