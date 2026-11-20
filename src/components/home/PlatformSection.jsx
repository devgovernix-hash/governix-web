import { ArrowRight, ArrowUpRight } from "lucide-react";
import { capabilities } from "@/utils/homeData";
import { motion } from "motion/react";

function PlatformSection() {
  return (
    <section id="platform" className="platform-section !pt-8 md:!pt-10 !pb-16">
      <div className="platform-inner">
        {/* Split Header: Left Title + Eyebrow, Right Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-2 mb-10"
        >
          <div className="max-w-[620px]">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[1.2px] text-gov-accent uppercase mb-3"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gov-accent" />
              THE GOVERNIX PLATFORM
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.2] text-gov-text tracking-tight"
            >
              Everything your institution needs to manage knowledge.
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-[14px] md:text-[15px] leading-[1.75] text-gov-muted max-w-[460px] lg:mb-1"
          >
            Bring organizational responsibilities, institutional documents and
            intelligent information discovery together.
          </motion.p>
        </motion.div>

        {/* Capability Cards with Staggered Entrance and Hover Animations */}
        <div className="platform-strip">
          {capabilities.map(
            ({ title, text, icon: Icon, className }, index) => (
              <motion.article
                key={title}
                className={`platform-capability ${className}`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.2 },
                }}
              >
                <motion.div
                  className="capability-symbol"
                  whileHover={{ scale: 1.08, rotate: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Icon />
                </motion.div>
                <div className="capability-index">
                  0{index + 1} <span />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <motion.a
                  href={
                    index === 0
                      ? "#organization"
                      : index === 1
                        ? "#documents"
                        : index === 2
                          ? "#intelligence"
                          : "#access"
                  }
                  aria-label={`Explore ${title}`}
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowUpRight />
                </motion.a>
              </motion.article>
            ),
          )}
        </div>

        {/* Bottom Baseline Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="platform-baseline"
        >
          <span>ONE GOVERNED WORKSPACE</span>
          <motion.a
            href="#platform"
            whileHover={{ x: 3 }}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gov-accent cursor-pointer"
          >
            Designed around the way banking organizations work{" "}
            <ArrowRight className="w-3 h-3 text-gov-accent" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default PlatformSection;
