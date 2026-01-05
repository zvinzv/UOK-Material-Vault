"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Clock12, Code2, FileText, Loader2, LoaderIcon } from "lucide-react"; // تأكد من مكتبة الأيقونات عندك
const MotionAlert = motion(Alert);
export default function AlertContentCarousel() {
  const [index, setIndex] = useState(0);

  const alerts = [
    {
      id: "dev",
      Icon: Code2,
      title: "Under Development",
      description:
        "This application is currently under active development (v0.0.1). Some features may be incomplete or unstable and are not ready for public use.",
    },
    {
      id: "data",
      Icon: FileText,
      title: "Data Disclaimer",
      description:
        "All information presented is simulated and not related to any real students, staff, or official records.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % alerts.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const CurrentIcon = alerts[index].Icon;

  return (
    // الـ Alert هنا ثابت لا يتحرك
    <Alert className="mt-8  max-w-xl mx-auto bg-card/25 backdrop-blur-lg overflow-hidden flex flex-col justify-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={alerts[index].id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col w-full"
        >
          <div className="flex items-center gap-2 mb-1">
            <CurrentIcon className="h-4 w-4 text-blue-400 " />
            <AlertTitle className="mb-0 whitespace-nowrap">
              {alerts[index].title}
            </AlertTitle>
            <div className=" h-0.5 grow">
              <div className="bg-foreground opacity-50 h-0.5 animate-[width-full_10s_linear]"></div>
            </div>
          </div>
          <AlertDescription>{alerts[index].description}</AlertDescription>
        </motion.div>
      </AnimatePresence>
    </Alert>
  );
}
