import { FC } from "react";
import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaFacebook,
    FaTwitter,
    FaInstagram,
    FaLinkedin,
    FaYoutube,
    FaPaperPlane,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Footer: FC = () => {
    const { t } = useTranslation();

    const services = [
        { key: "restaurants", label: "services.items.restaurants.title" },
        { key: "homeowners", label: "services.items.homeowners.title" },
        { key: "commercial", label: "services.items.commercial.title" },
        { key: "paintRight", label: "services.items.paintRight.title" },
        { key: "professional", label: "services.items.professional.title" },
        { key: "shopping", label: "services.items.shopping.title" },
    ];

    const posts = [
        { key: "post1", title: "blog.posts.post1.title" },
        { key: "post2", title: "blog.posts.post2.title" },
        { key: "post3", title: "blog.posts.post3.title" },
    ];

    const links = [
        { key: "home", label: "nav.home" },
        { key: "faq", label: "nav.faq" },
        { key: "contact", label: "nav.contact" },
    ];

    return (
        <footer className="bg-gradient-to-r from-purple-800 to-yellow-500 text-white w-full justify-around">
            {/* Newsletter */}
            <div className="py-10 text-center w-full px-6 md:px-12">
                <h2 className="text-2xl font-bold">{t("footer.newsletterTitle")}</h2>
                <p className="text-sm mt-2">{t("footer.newsletterSubtitle")}</p>
                <div className="mt-5 flex justify-center w-full">
                    <div className="relative w-full max-w-xl">
                        <input
                            type="email"
                            placeholder="Enter your email..."
                            className="w-full py-3 px-5 rounded-full text-black bg-white focus:outline-none"
                        />
                        <button
                            type="button"
                            className="absolute top-1/2 -translate-y-1/2 right-2 bg-gradient-to-r from-purple-500 to-yellow-400 p-3 rounded-full text-white shadow-md hover:scale-110 transition-transform duration-300"
                        >
                            <FaPaperPlane />
                        </button>
                    </div>
                </div>
            </div>

            {/* Footer content full width */}
            <div className="py-12 px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 border-t border-white/30 w-full justify-around">
                {/* Company Info */}
                <div className="justify-around">
                    <h3 className="text-xl font-bold">
                        <span className="text-yellow-300">{t("nav.logo.part1")}</span>{" "}
                        <span className="text-yellow-300">{t("nav.logo.part2")}</span>
                    </h3>
                    <p className="mt-4 text-sm">{t("footer.companyDescription")}</p>
                    <ul className="mt-4 space-y-2 text-sm">
                        <li className="flex items-center gap-2">
                            <FaMapMarkerAlt className="flex-shrink-0" />
                            <span>{t("footer.address")}</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <FaPhoneAlt className="flex-shrink-0" />
                            <span>{t("footer.phone")}</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <FaEnvelope className="flex-shrink-0" />
                            <span>{t("footer.email")}</span>
                        </li>
                    </ul>
                </div>

                {/* Our Service */}
                <div>
                    <h3 className="text-xl font-bold mb-4">{t("footer.ourService")}</h3>
                    <ul className="space-y-2 text-sm">
                        {services.map((service, idx) => (
                            <li
                                key={idx}
                                className="relative w-fit cursor-pointer transition-all duration-300 hover:text-yellow-200 
                                after:content-[''] after:block after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                                after:bg-yellow-200 hover:after:w-full after:transition-all after:duration-300"
                            >
                                {t(service.label)}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Latest Post */}
                <div>
                    <h3 className="text-xl font-bold mb-4">{t("footer.latestPost")}</h3>
                    <ul className="space-y-3 text-sm">
                        {posts.map((post, idx) => (
                            <li
                                key={idx}
                                className="relative w-fit cursor-pointer transition-all duration-300 hover:text-yellow-200 
                                after:content-[''] after:block after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                                after:bg-yellow-200 hover:after:w-full after:transition-all after:duration-300"
                            >
                                <p className="font-medium">{t(post.title)}</p>
                                <span className="text-gray-200 text-xs">
                                    {t("blog.posts.common.by")} Admin {t("blog.posts.common.on")} Dec 2024
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Other Links */}
                <div>
                    <h3 className="text-xl font-bold mb-4">{t("footer.otherLinks")}</h3>
                    <ul className="space-y-2 text-sm">
                        {links.map((link, idx) => (
                            <li
                                key={idx}
                                className="relative w-fit cursor-pointer transition-all duration-300 hover:text-yellow-200 
                                after:content-[''] after:block after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 
                                after:bg-yellow-200 hover:after:w-full after:transition-all after:duration-300"
                            >
                                {t(link.label)}
                            </li>
                        ))}
                    </ul>
<button
    type="button"
    onClick={() => window.location.href = "tel:+917823862225"} // Replace with your number
    className="mt-4 bg-purple-500 text-white px-5 py-2 rounded-full hover:bg-purple-600 transition-transform duration-300 hover:scale-105"
>
    {t("footer.callNow")}
</button>

                </div>
            </div>

            {/* Bottom bar */}
            <div className="bg-yellow-500 text-black font-semibold py-4 px-8 flex flex-col md:flex-row justify-between items-center w-full gap-4 text-center md:text-left border-t border-black/10">
                <p className="text-[15px]">
                    {t("footer.copyright_base")}
                </p>
                
                <p className="text-[15px] flex flex-wrap items-center justify-center gap-1.5 font-medium">
                    <span>{t("footer.developed_label")}</span>
                    <span className="font-extrabold text-purple-900 hover:text-purple-950 transition-colors duration-300 underline decoration-2 decoration-purple-900 cursor-pointer">
                        Pooja Mandale
                    </span>
                </p>

                <div className="flex gap-4 text-black text-xl">
                    <a
                        href="https://www.facebook.com/people/Jk-painters-services/100082887624934/" // replace with your page
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaFacebook className="hover:text-purple-700 transition-colors duration-300 cursor-pointer" />
                    </a>
                    <a
                        href="https://twitter.com/YourHandle"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaTwitter className="hover:text-purple-700 transition-colors duration-300 cursor-pointer" />
                    </a>
                    <a
                        href="https://www.instagram.com/jk_peinters_service_kishor_jad/#"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaInstagram className="hover:text-purple-700 transition-colors duration-300 cursor-pointer" />
                    </a>
                    <a
                        href="https://linkedin.com/in/YourProfile"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaLinkedin className="hover:text-purple-700 transition-colors duration-300 cursor-pointer" />
                    </a>
                    <a
                        href="https://youtu.be/dA_cdQ404Ro"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaYoutube className="hover:text-purple-700 transition-colors duration-300 cursor-pointer" />
                    </a>
                </div>
            </div>

        </footer>
    );
};

export default Footer;
