import avatar1 from "../../assets/3d-illustration-avatar-profile-man-collection-guy-cheerful_716220_wh860.png";
import avatar2 from "../../assets/icon-256x256.png";
import avatar3 from "../../assets/png-clipart-avatar-user-computer-icons-software-developer-avatar-child-face-thumbnail.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function Reviews() {
  const reviews = [
    {
      icon: avatar1,
      name: "John Doe",
      rating: 5,
      comment:
        "Easily create, update, and complete tasks with a clean interface.",
    },
    {
      icon: avatar2,
      name: "Tom Crouse",
      rating: 4,
      comment: "Work together with your team and assign tasks efficiently.",
    },
    {
      icon: avatar3,
      name: "Van Diesel",
      rating: 3,
      comment: "Stay on top of your productivity with clear progress tracking.",
    },
  ];

  return (
    <section className="container fade-section mx-auto py-16 mt-4 px-4 md:scroll-mt-24" id="reviews">
      <div className="text-center mb-12">
        <h2 className="text-4xl text-gray-700  font-semibold relative inline-block after:content-[''] after:block after:w-16 after:h-1 after:bg-gradient-to-r after:from-gray-700 after:to-gray-500 after:mx-auto after:mt-2">
          Reviews
        </h2>
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        slidesPerView={1}
      >
        {reviews.map((review, index) => (
          <SwiperSlide key={index} className="p-4">
            <div className="shadow-lg bg-white py-10  rounded-2xl p-6 text-center transition-transform ">
              <img
                src={review.icon}
                alt={review.name}
                className="w-24 h-24 mx-auto rounded-full mb-4 border-4 border-gray-200 "
              />
              <h3 className="text-xl font-semibold text-gray-800 ">
                {review.name}
              </h3>

              <div className="flex justify-center my-2">
                {[...Array(5)].map((_, i) => (
                  <i
                    key={i}
                    className={`mx-1 fa-star ${
                      i < review.rating
                        ? "fa-solid text-yellow-500"
                        : "fa-regular text-gray-400"
                    }`}
                  ></i>
                ))}
              </div>

              <p className="text-gray-600  italic">
                "{review.comment}"
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}
