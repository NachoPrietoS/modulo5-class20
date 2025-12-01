import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./componets/Layout/Layout"
import Home from "./pages/Home/Home"
import News from "./pages/News/News"
import Hooks from "./pages/Hooks/Hooks"
import Questions from "./pages/Questions/Questions"


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/noticias" element={<News />} />
            <Route path="/hooks" element={<Hooks />} />
            <Route path="/preguntas" element={<Questions />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
