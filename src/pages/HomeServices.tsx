import React from "react";
import {useTranslation} from "react-i18next";
import { motion } from "framer-motion";

interface Service {
  titleKey: string;
  descriptionKey: string;
  image: string;
}

const HomeServices: React.FC = () => {
  const {t} = useTranslation();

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
    <div className="flex flex-col min-h-screen bg-gray-50/50 py-12 overflow-hidden">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3">
          {t("services.title")}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
        <p className="text-gray-600 text-base max-w-xl mx-auto whitespace-pre-line leading-relaxed text-center">
          {t("services.description")}
        </p>
      </motion.div>

      {/* Cards Section */}
      <div className="w-11/12 md:w-4/5 mx-auto rounded-3xl bg-white shadow-xl p-8 sm:p-10 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              key={index}
            >
              <ServiceCard
                titleKey={t(service.titleKey)}
                descriptionKey={t(service.descriptionKey)}
                image={service.image}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeServices;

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
