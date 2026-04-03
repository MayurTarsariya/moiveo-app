import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Components/Header";
import { Footer } from "./Components/Footer";
import { MobileNavigation } from "./Components/MobileNavigation";
import axios from "axios";
import { useCallback, useEffect } from "react";
import { useDispatch } from "react-redux";
import { setBannerData, setImageURL } from "./Store/moiveoSlice";

export const App = () => {
  const dispatch = useDispatch();
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  const fetchTrendingData = useCallback(async () => {
    try {
      const response = await axios.get("/trending/all/week");
      dispatch(setBannerData(response.data.results));
    } catch (error) {
      console.log(error);
    }
  }, [dispatch]);

  const fetchConfiguration = useCallback(async () => {
    try {
      const response = await axios.get("/configuration");
      dispatch(
        setImageURL(response.data.images.secure_base_url + "original")
      );
    } catch (error) {
      console.log(error);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchTrendingData();
    fetchConfiguration();
  }, [fetchTrendingData, fetchConfiguration]);
  return (
    <main className="pb-14 lg:pb-0">
      <Header />
      <div className="min-h-[90vh]">
        <Outlet />
      </div>
      <Footer />
      <MobileNavigation />
    </main>
  );
};
