import React from "react";
import { useTranslation } from "react-i18next";
import Footer from "./Footer";

interface Service {
  titleKey: string;
  descriptionKey: string;
  image: string;
}

const Services: React.FC = () => {
  const { t } = useTranslation();

const services: Service[] = [
  {
    titleKey: "services.items.restaurants.title",
    descriptionKey: "services.items.restaurants.description",
    image: "https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/service/service1.png",
  },
  {
    titleKey: "services.items.homeowners.title",
    descriptionKey: "services.items.homeowners.description",
    // image: "../assets/service2.png",
    image: "https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/service/service2.png",
  },
  {
    titleKey: "services.items.commercial.title",
    descriptionKey: "services.items.commercial.description",
    // image: "../assets/service3.png",
    image: "https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/service/service3.png",
  },
  {
    titleKey: "services.items.paintRight.title",
    descriptionKey: "services.items.paintRight.description",
    // image: "../assets/service4.png",
    image: "https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/service/service4.png",
  },
  {
    titleKey: "services.items.professional.title",
    descriptionKey: "services.items.professional.description",
    // image: "../assets/service5.png",
    image: "https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/service/service5.png",
  },
  {
    titleKey: "services.items.shopping.title",
    descriptionKey: "services.items.shopping.description",
    // image: "../assets/service6.png",
    image: "https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/service/service6.png",
  },
];


  return (
    <div className="flex flex-col min-h-screen">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400 py-12 text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
          {t("services2Title")}
        </h2>
        <p className="text-white/90 text-sm md:text-base">
          {t("breadcrumb.home")} <span className="mx-1">➜</span>{" "}
          {t("breadcrumb.services")}
        </p>
      </div>

      {/* Cards Section */}
      <div className="bg-white w-11/12 md:w-4/5 mx-auto -mt-12 rounded-lg shadow-lg p-8 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              titleKey={t(service.titleKey)}
              descriptionKey={t(service.descriptionKey)}
              image={service.image}
            />
          ))}
        </div>
      </div>

      {/* ✅ Footer placed at bottom */}
      <Footer />
    </div>
  );
};

export default Services;

interface ServiceCardProps {
  titleKey: string;
  descriptionKey: string;
  image: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  titleKey,
  descriptionKey,
  image,
}) => {
  return (
    <div
      className="group bg-white shadow-md rounded-2xl p-6 flex flex-col items-center text-center 
                 transition-all duration-500 ease-in-out hover:shadow-xl 
                 hover:bg-gradient-to-r hover:from-yellow-500 hover:to-purple-500"
    >
      {/* Image with hover rotation only */}
      <div className="overflow-hidden rounded-md">
        <img
          src={image}
          alt={titleKey}
          className="w-40 h-28 object-cover rounded-md transition-transform duration-500 ease-in-out 
               group-hover:rotate-[45deg] group-hover:scale-[1.8]"
        />
      </div>

      {/* Title */}
      <h3
        className="font-bold text-lg mt-4 transition-colors duration-500 
                   group-hover:text-white"
      >
        {titleKey}
      </h3>

      {/* Description */}
      <p
        className="text-gray-500 text-sm mt-2 transition-colors duration-500 
                   group-hover:text-gray-100"
      >
        {descriptionKey}
      </p>
    </div>
  );
};
