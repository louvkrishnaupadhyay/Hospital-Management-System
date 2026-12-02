import {createBrowserRouter, RouterProvider} from 'react-router-dom'

import About from "./pages/About"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import Services from "./pages/Services"

const router = createBrowserRouter([
    {
      path:"/",
      element:<Home />
    },
    {
      path:"/about",
      element:<About />
    },
    {
      path:"/contact",
      element:<Contact />
    },
    {
      path:"/services",
      element:<Services />
    }
]);
function App(){
  return <RouterProvider router={router} />
}
export default App;