
import HomePages from "../pages/HomePages/HomePages";
import NotFoundPages from "../pages/NotFoundPages/NotFoundPages";
import OrderPages from "../pages/OrderPages/OrderPages";
import ProductDetailsPages from "../pages/ProductDetailsPages/ProductDetailsPages";
import ProductPages from "../pages/ProductPages/ProductPages";
import SignInPages from "../pages/SignInPages/SignInPages";
import SignUpPages from "../pages/SignUpPages/SignUpPages";
import { TypeProductPage } from "../pages/TypeProductPage/TypeProductPage";

const routes = [
  {
    path: '/',
    element: <HomePages />,
    isShowHeader: true,
  },
  {
    path: '/order',
    element: <OrderPages />,
    isShowHeader: true,
  },
  {
    path: '/product',
    element: <ProductPages />,
    isShowHeader: true,
  },
  {
    path: '/type',
    element: <TypeProductPage />,
    isShowHeader: true,
  },
  {
    path: '/sign-in',
    element: <SignInPages />,
    isShowHeader: false,
  },
  {
    path: '/sign-up',
    element: <SignUpPages />,
    isShowHeader: false,
  },
  {
    path: '/product-details',
    element: <ProductDetailsPages />,
    isShowHeader: true,
  },
  {
    path: '*',
    element: <NotFoundPages />,
    isShowHeader: false,
  },
];

export default routes;

// chứa các route của các ứng dụng React