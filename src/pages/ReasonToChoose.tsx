import React from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface FeatureItemProps {
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ title, description }) => {
  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center mb-3">
        <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-4">
          <Check className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
      </div>
      <p className="text-white/90 text-base leading-relaxed ml-12">{description}</p>
    </motion.div>
  );
};

const ReasonToChoose: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-gradient-to-br from-purple-500 via-purple-600 to-yellow-400 py-20 mb-24">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Section */}
          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Gradient blob background */}
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-gradient-to-tr from-yellow-300 to-purple-400 rounded-full blur-3xl opacity-70 animate-pulse" />

            {/* Painter image */}
            <img
              src="https://live.theclassictemplates.com/painting-company-pro/wp-content/themes/painting-company-pro/assets/choose/chooseus.png"
              alt="Professional painter with paint roller"
              className="relative w-80 sm:w-96 lg:w-full max-w-md rounded-2xl shadow-xl"
            />
          </motion.div>

          {/* Content Section */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                {t("reasonToChoose.title")}
              </h1>
              <p className="text-white/90 text-base leading-relaxed mb-6">
                {t("reasonToChoose.description")}
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-6">
              <FeatureItem
                title={t("reasonToChoose.features.topRated.title")}
                description={t("reasonToChoose.features.topRated.description")}
              />

              <FeatureItem
                title={t("reasonToChoose.features.superiorQuality.title")}
                description={t("reasonToChoose.features.superiorQuality.description")}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ReasonToChoose;
