"use client";
import Image from "next/image";

export default function DrAQKhan() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-4 bg-gradient-to-r from-green-700 to-blue-600 text-white shadow-md rounded-b-2xl">
        <h1 className="text-2xl font-bold italic">⚛️ Dr. Abdul Qadeer Khan</h1>
        <div className="space-x-6">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="text-center py-16">
        <h2 className="text-4xl font-bold text-green-700 mb-4">
          Tribute to Dr. Abdul Qadeer Khan
        </h2>
        <p className="text-lg max-w-xl mx-auto">
          The father of Pakistan’s nuclear program — a visionary scientist  
          who made the nation’s defense strong and unshakable.
        </p>

        <div className="mt-10 flex justify-center">
          <Image
            src="/aq.jpg"
            alt="Dr Abdul Qadeer Khan"
            width={350}
            height={350}
            className="rounded-2xl shadow-lg hover:scale-105 transition-transform"
          />
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-16 bg-gradient-to-r from-green-50 via-white to-blue-50 text-center"
      >
        <h2 className="text-3xl font-bold text-green-700 mb-4">About Dr. A.Q. Khan</h2>
        <p className="max-w-3xl mx-auto text-lg leading-relaxed">
          Dr. Abdul Qadeer Khan (1936–2021) was a Pakistani nuclear physicist  
          and metallurgical engineer who played a key role in developing Pakistan’s  
          atomic program. Known as the <strong>Father of Pakistan’s Nuclear Bomb</strong>,  
          he dedicated his life to strengthening national security and scientific progress.
          <br /><br />
          His contributions brought pride and independence to the nation, and his  
          legacy continues to inspire generations of scientists and engineers.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-4">Contact & Tribute</h2>
        <p className="text-lg mb-6">
          Share your message to honor the legacy of Dr. Abdul Qadeer Khan.
        </p>
        <div className="max-w-md mx-auto bg-white shadow-lg p-6 rounded-2xl">
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full border p-3 rounded-lg"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-green-700 to-blue-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
            >
              Submit Tribute
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-4 bg-gradient-to-r from-green-700 to-blue-600 text-white rounded-t-2xl">
        © 2025 Tribute to Dr. Abdul Qadeer Khan — The Pride of Pakistan ⚛️
      </footer>
    </main>
  );
}
