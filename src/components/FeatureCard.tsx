import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { motion } from "framer-motion";


interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  isCentered?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const FeatureCard = ({
  icon,
  title,
  description,
  isCentered = false,
  className,
  style,
}: FeatureCardProps) => {
  return (
    <motion.div
      className={cn(
        "relative rounded-lg p-6 ",
        className
      )}
      style={style}
      animate={isCentered ? {
        background: "linear-gradient(135deg, #7F3FFF 0%, #A259FF 100%)",
        color: "#fff",
        boxShadow: "0 4px 24px 0 rgba(127,63,255,0.15)",
      } : {
        background: "#fafafa",
        color: "#222",
        boxShadow: "0 2px 8px 0 rgba(0,0,0,0.04)",
      }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div
        className={cn(
          "mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full"
        )}
        style={isCentered ? { background: "rgba(255,255,255,0.15)" } : { background: "#FEF3C7" }}
      >
        <div style={isCentered ? { color: "#fff" } : { color: "#F59E42" }}>
          {icon}
        </div>
      </div>
      <h3
        className={cn(
          "mb-3 text-xl font-semibold"
        )}
        style={isCentered ? { color: "#fff" } : { color: "#222" }}
      >
        {title}
      </h3>
      <p
        className={cn(
          "text-sm leading-relaxed"
        )}
        style={isCentered ? { color: "#fff" } : { color: "#444" }}
      >
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;
