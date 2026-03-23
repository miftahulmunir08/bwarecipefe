import { Swiper, SwiperSlide } from "swiper/react";
import CategoryCard from "../components/CategoryCard";
import CategoryCardSkeleton from "../components/CategoryCardSkeleton";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Category } from "../types/type";

export default function CategoryWrapper() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // const fetchCategories = async () => {
    //   try {
    //     const response = await axios.get("http://localhost:3000/categories");
    //     setCategories(response.data);
    //   } catch (error) {
    //     setError("Failed to fetch categories");
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchCategories();

    axios
      .get("http://localhost:8000/api/categories")
      .then((response) => {
        setCategories(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <section id="Categories" className="mt-[30px]">
      <div className="flex items-center justify-between px-5">
        <h2 className="font-bold">By Categories</h2>
      </div>
      <div className="w-full mt-3">
        <Swiper
          className="w-full mt-3 !overflow-visible"
          direction="horizontal"
          spaceBetween={16}
          slidesPerView="auto"
          slidesOffsetBefore={20}
          slidesOffsetAfter={20}
        >
          {loading
            ? Array.from({ length: 10 }).map((_, index) => (
                <SwiperSlide
                  key={index}
                  className="!w-fit pb-[30px]"
                >
                  <CategoryCardSkeleton />
                </SwiperSlide>
              ))
            : categories.map((category) => (
                <SwiperSlide
                  key={category.id}
                  className="!w-fit pb-[30px]"
                >
                  <CategoryCard category={category} />
                </SwiperSlide>
              ))}
        </Swiper>
      </div>
    </section>
  );
}
