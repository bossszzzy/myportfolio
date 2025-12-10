"use client";

import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import "flag-icons/css/flag-icons.min.css";
import { div } from "framer-motion/client";

type Lang = "th" | "en";

export default function ChangeLanguage() {
  const { i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = (localStorage.getItem("lang") as Lang) || "th";
    if (i18n.language !== savedLang) {
      i18n.changeLanguage(savedLang);
    }
    setMounted(true);
  }, [i18n]);

  if (!mounted) return null;

  const toggleLanguage = () => {
    const newLang = i18n.language === "th" ? "en" : "th";
    i18n.changeLanguage(newLang);
    localStorage.setItem("lang", newLang);
  };

  const label = i18n.language === "th" ? (<div className="fi fi-th"></div>) : (<div className="fi fi-us"></div>) ;

  return (
    <div>
      <Button variant={"ghost"} onClick={toggleLanguage}>{label}</Button>
    </div>
  );
}
