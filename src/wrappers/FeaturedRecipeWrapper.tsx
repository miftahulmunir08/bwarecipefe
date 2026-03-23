import { Swiper, SwiperSlide } from "swiper/react";
import FeaturedRecipeCard from "../components/FeaturedRecipe";
import FeaturedRecipeSkeleton from "../components/FeaturedRecipeSkeleton";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Recipe } from "../types/type";

export default function FeaturedRecipeWrapper() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/recipes")
      .then((response) => {
        setRecipes(response.data.data);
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
    <section id="MadeByPeople">
      <div className="flex items-center justify-between px-5">
        <h2 className="font-bold">Made by People</h2>
        <a
          href="#"
          className="font-semibold text-sm leading-[21px] text-[#FF4C1C]"
        >
          Explore All
        </a>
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
            ? Array.from({ length: 5 }).map((_, index) => (
                <SwiperSlide key={index} className="!w-fit">
                  <FeaturedRecipeSkeleton />
                </SwiperSlide>
              ))
            : recipes.map((recipe) => (
                <SwiperSlide key={recipe.id} className="!w-fit">
                  <FeaturedRecipeCard recipe={recipe} />
                </SwiperSlide>
              ))}
        </Swiper>
      </div>
    </section>
  );
}
