import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

const projects = [
  {
    id: 1,
    titleKey: "outsidePainting",
    img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=500&auto=format&fit=crop",
    descriptionKey: "outsidePaintingDesc",
  },
  {
    id: 2,
    titleKey: "homePainting",
    img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=500&auto=format&fit=crop",
    descriptionKey: "homePaintingDesc",
  },
  {
    id: 3,
    titleKey: "penthousePainting",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=500&auto=format&fit=crop",
    descriptionKey: "penthousePaintingDesc",
  },
  {
    id: 4,
    titleKey: "luxuryVilla",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
    descriptionKey: "luxuryVillaDesc",
  },
  {
    id: 5,
    titleKey: "interiorDesign",
    img: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?q=80&w=387&auto=format&fit=crop",
    descriptionKey: "interiorDesignDesc",
  },
  {
    id: 6,
    titleKey: "modernApartment",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=387&auto=format&fit=crop",
    descriptionKey: "modernApartmentDesc",
  },
];

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <div className="text-center py-20 text-gray-600">
        <p>{t("projects.notFound") || "Project not found."}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 p-6 md:p-12">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-700 hover:text-purple-600 mb-6 transition"
      >
        <ArrowLeft className="w-5 h-5" /> {t("projects.back") || "Back"}
      </button>

      {/* Project Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden transform transition duration-500 hover:shadow-2xl">
        <div className="relative">
          <img
            src={project.img}
            alt={t(`projects.items.${project.titleKey}`)}
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          <h1 className="absolute bottom-6 left-6 text-2xl md:text-3xl font-bold text-white drop-shadow-lg">
            {t(`projects.items.${project.titleKey}`)}
          </h1>
        </div>

        <div className="p-8 md:p-10">
          <p className="text-base text-gray-700 leading-relaxed mb-6">
            {t(`projects.descriptions.${project.descriptionKey}`)}
          </p>

          {/* CTA */}
          <div className="flex justify-center">
            <button className="px-6 py-3 rounded-full bg-purple-600 text-white font-semibold shadow-md hover:bg-purple-700 hover:shadow-lg transition">
              {t("projects.contactUs") || "Contact Us"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
