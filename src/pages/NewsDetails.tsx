import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, Calendar, User, Tag } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  author: string;
  date: string;
  content: string;
  fullContent: string;
  image: string;
  category: string;
}

const NewsDetail = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  // Get news item from location state or fallback from i18n
  const newsItem: NewsItem = location.state?.newsItem || {
    id: parseInt(id || "0"),
    title: t(`recentNews.items.${id}.title`),
    author: t("recentNews.author"),
    date: t(`recentNews.items.${id}.date`, t("common.defaultDate")),
    content: t(`recentNews.items.${id}.content`),
    fullContent: t(`recentNews.items.${id}.fullContent`, t("common.defaultContent")),
    image:
      "https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop",
    category: t(`recentNews.items.${id}.category`, t("common.defaultCategory")),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            {t("common.back")}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero Image */}
       {/* Hero Image */}
<div className="relative overflow-hidden rounded-2xl mb-8 shadow-xl">
  <img
    src="https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
    alt={newsItem.title}
    className="w-full h-64 md:h-[500px] lg:h-[600px] object-cover object-center transition-transform duration-500 hover:scale-105"
    loading="lazy"
  />
  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
  <div className="absolute bottom-6 left-6">
    <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-medium shadow-md">
      {newsItem.category}
    </span>
  </div>
</div>


        {/* Article Content */}
        <article className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          {/* Title */}
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-6 leading-snug">
            {newsItem.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-8 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              <span className="text-sm md:text-base">{newsItem.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="text-sm md:text-base">{newsItem.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-blue-600" />
              <span className="text-sm md:text-base">{newsItem.category}</span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed mb-6 text-lg">
              {newsItem.content}
            </p>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p>{newsItem.fullContent}</p>

              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mt-8 mb-4">
                {t("newsDetail.aboutProject")}
              </h3>
              <p>{t("newsDetail.projectDescription")}</p>

              <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mt-8 mb-4">
                {t("newsDetail.ourServices")}
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>{t("newsDetail.service1")}</li>
                <li>{t("newsDetail.service2")}</li>
                <li>{t("newsDetail.service3")}</li>
                <li>{t("newsDetail.service4")}</li>
                <li>{t("newsDetail.service5")}</li>
              </ul>

              {/* Highlight Box */}
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 my-8 rounded-r-lg shadow-sm">
                <p className="text-blue-800 font-medium italic">
                  {t("newsDetail.quote")}
                </p>
                <p className="text-blue-600 text-sm mt-2">- PM Painters Team</p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 p-6 sm:p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white shadow-lg text-center">
            <h3 className="text-lg md:text-xl font-semibold mb-2">
              {t("newsDetail.ctaTitle")}
            </h3>
            <p className="mb-4 text-sm md:text-base">
              {t("newsDetail.ctaDescription")}
            </p>
            <button className="bg-white text-blue-700 px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition-colors duration-300 shadow-md">
              {t("newsDetail.ctaButton")}
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};

export default NewsDetail;
