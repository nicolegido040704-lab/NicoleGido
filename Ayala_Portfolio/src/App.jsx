import Navigation from "./components/Navigation"
import Home from "./components/Home"
import About from "./components/About"
import Favorites from "./components/Favorites"
import Hobbies from "./components/Hobbies"
import Skills from "./components/Skills"
import Achievements from "./components/Achievements"
import Footer from "./components/Footer"
export default function App() {
  return (
    <>
      <Navigation></Navigation>
      <Home></Home>
      <About></About>
      <Favorites></Favorites>
      <Hobbies></Hobbies>
      <Skills></Skills>
      <Achievements></Achievements>
      <Footer></Footer>
    </>
  );
}