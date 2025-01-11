import { RouterProvider, createBrowserRouter } from 'react-router-dom';

//components
import Home from './ui/Home';
import PageError from './ui/PageError';
import Menu from './features/menu/Menu';
import Cart from './features/cart/Cart';
import CreateOrder from './features/order/CreateOrder';
import Order from './features/order/Order';

//layout 
import AppLayout from './ui/AppLayout';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <PageError />,

    children: [
      {
        index:true ,
        element: <Home />,
      },
      {
        path: '/menu',
        element: <Menu />,
      },

      { 
        path: '/cart', 
        element: <Cart /> 
      },
      {
        path: '/order/new',
        element: <CreateOrder />,
      },
      {
        path: '/order/:orderId',
        element: <Order />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
