import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Main from './components/Main.jsx'
import Help from './components/Help.jsx'
import Offers from './components/Offers.jsx'
import SignIn from './components/SignIn.jsx'
import Cart from './components/Cart.jsx'
import Search from './components/Search.jsx'
import Error from './components/Error.jsx'
import RestaurentDetails from './components/RestaurentDetails.jsx'
import { Provider } from 'react-redux'
import appStore from './utils/appStore.js'

const appRoute = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        path: "/",
        element: <Main/>
      },
      {
        path: "/search",
        element: <Search/>
      },
      {
        path: "/help",
        element: <Help/>
      },
      {
        path: "/offers",
        element: <Offers/>
      },
      {
        path: "/signin",
        element: <SignIn/>
      },
      {
        path: "/cart",
        element: <Cart/>
      },
      {
        path: "/restaurent/:id",
        element: <RestaurentDetails/>
      }
    ],
    errorElement: <Error/>
  },
  

])

createRoot(document.getElementById('root')).render(
  <Provider store = {appStore}>
      <RouterProvider router ={appRoute}></RouterProvider>
  </Provider>
    
)
