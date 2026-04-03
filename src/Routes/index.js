import { App } from "./../App";
import { Home } from "./../Pages/Home";
import { ExplorePage } from "./../Pages/ExplorePage";
import { Detailed } from "./../Pages/Detailed";
import { SearchPage } from "./../Pages/SearchPage";
const { createBrowserRouter } = require("react-router-dom");

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: ":explore",
        element: <ExplorePage />,
      },
      {
        path: ":explore/:id",
        element: <Detailed />,
      },
      {
        path: "search",
        element: <SearchPage />,
      },
    ],
  },
]);
