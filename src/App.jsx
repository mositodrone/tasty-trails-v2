import gsap from "gsap"
import { ScrollTrigger, SplitText } from "gsap/all"

gsap.registerPlugin(ScrollTrigger, SplitText)
const App = () => {
  return (
    <main>
      <h1 className="text-blue-500 text-2xl text-center">Tasty Trails</h1>
    </main>
  )
}

export default App