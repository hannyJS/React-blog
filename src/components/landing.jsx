import Blogposts from "./blogposts";
import Hero from "./hero";
import Navbar from "./navbar";
import Footer from "./footer";

export default function Landing() {
  return (
    <div>
      <Navbar />
      <main className="w-full flex justify-center mt-10">
        <section className="w-[90%]">
          <Hero />
          <Blogposts />
          
        </section>

      </main>
      <Footer />
    </div>
  )
}
