import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    titleKey: "outsidePainting",
    descriptionKey: "outsidePaintingDesc",
    img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 2,
    titleKey: "homePainting",
    descriptionKey: "homePaintingDesc",
    img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 3,
    titleKey: "penthousePainting",
    descriptionKey: "penthousePaintingDesc",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: 4,
    titleKey: "luxuryVilla",
    descriptionKey: "luxuryVillaDesc",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    titleKey: "interiorDesign",
    descriptionKey: "interiorDesignDesc",
    img: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?q=80&w=387&auto=format&fit=crop",
  },
  {
    id: 6,
    titleKey: "modernApartment",
    descriptionKey: "modernApartmentDesc",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=387&auto=format&fit=crop",
  },
];

export default function ProjectCards() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen overflow-hidden py-12">
      {/* Section Heading */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3">
          {t("projects.title")}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-yellow-500 mx-auto mb-6"></div>
        <p className="text-gray-650 text-base max-w-xl mx-auto">
          {t("projects.description")}
        </p>
      </motion.div>

      {/* Project Cards */}
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              key={project.id} 
              className="group cursor-pointer bg-white rounded-3xl p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-2xl group-hover:rounded-none mb-6 transition-all duration-500">
                <img
                  src={project.img}
                  alt={t(`projects.items.${project.titleKey}`)}
                  className="w-full h-72 object-cover transform transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-purple-400 to-yellow-400 opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-950 mb-2 text-center group-hover:text-purple-600 transition-colors">
                {t(`projects.items.${project.titleKey}`)}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-center mb-6 text-sm leading-relaxed line-clamp-2">
                {t(`projects.descriptions.${project.descriptionKey}`)}
              </p>

              {/* View Button */}
              <div className="text-center">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0px 4px 12px rgba(168, 85, 247, 0.2)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(`/project/${project.id}`)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-purple-50 text-purple-700 rounded-full font-bold text-sm cursor-pointer hover:bg-purple-100 transition-all duration-300"
                >
                  <span>{t("projects.viewProject")}</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
