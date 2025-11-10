import { createBrowserRouter, Outlet } from "react-router-dom";
import Wrapper from "./wrapper";
import Home from "./pages/Home";
import Book from "./pages/book";
import Category from "./pages/category";
import CategoryDetail from "./pages/category/detail";
import RequestDetail from "./pages/request";

// Admin
import SignIn from "./pages/auth/signin";

const routers = [
  {
    element: (
      <Wrapper>
        <Outlet />
      </Wrapper>
    ),
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/book",
        element: <Book />,
      },
      {
        path: "/category",
        element: <Category />,
      },
      {
        path: "/category/:id",
        element: <CategoryDetail />,
      },
      {
        path:"/request",
        element: <RequestDetail />
      }
    ],
  },
  {
    path:"/signin",
    element: <SignIn />
  }
];

export const router = createBrowserRouter(routers, {
  future: {
    v7_normalizeFormMethod: true,
  },
});
