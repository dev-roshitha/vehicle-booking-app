import Header from "./components/header"
import Footer from "./components/footer"
import Hero from "./sections/Hero"

export default function Home() {
  return (
    <div className="">
      <Header/>
      <main className="">
        <Hero/>
      </main>
      <Footer/>
    </div>
  );
}
