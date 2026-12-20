import { motion } from "framer-motion";
import { usePreferences } from "@/lib/preferences";

const Footer = () => {
  const { t } = usePreferences();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-background border-t border-border">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-muted-foreground max-md:text-center"
          >
            © {currentYear} David Kaio. {t("Todos os direitos reservados.")}
          </motion.p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
