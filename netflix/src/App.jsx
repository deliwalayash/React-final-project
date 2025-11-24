
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom' 
import {Home} from './components/Home'
import Contact from './components/Contact'
import Blog from './components/Blog'
import Applayout from './Applayout/Applayout'
import New from './components/New'

function App() {

  const router = createBrowserRouter([
    {
      path:'/',
      element:<Applayout></Applayout>,
      children:[
         {
      path:'/',
      element:<Home></Home>
    },
    {
      path:"/contact",
      element:<Contact></Contact>
    },
    {
      path:"/blog",
      element:<Blog></Blog>
      },
    {
      path:"/new",
      element:<New></New>
      }

      ]
    },
   
  ])
  return (
    <>
   <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
