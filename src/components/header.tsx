'use client'

import Link from "next/link";
import ChangeLanguage from "./changeLanguage";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { githubIcon, linkedinIcon } from "./icon/icon";

export default function Header() {
  const { t } = useTranslation()
  return (
    <div className="px-8 py-2 w-full flex flex-row justify-between items-center bg-gradient-to-r from-[#A6BCD5] to-[#D9D6DB] shadow-md">
      <div className="flex gap-8">
        <Button variant={"ghost"}>
          <Link href="/">{t("header.port")}</Link>
        </Button>
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 flex gap-12 items-center">
        <Link
          href="https://github.com/bossszzzy"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          {githubIcon()}
        </Link>
        <Link
          href="https://www.linkedin.com/in/natchapon-cholwatthanatanakorn-84b81128b/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          {linkedinIcon()}
        </Link>
      </div>
      <div className="flex gap-2 items-center">
        <Button variant={"ghost"}>
          <Link href="/">{t("header.home")}</Link>
        </Button>
        <Button variant={"ghost"}>
          <Link href="/about">{t("header.about")}</Link>
        </Button>
        <Button variant={"ghost"}>
          <Link href="/works">{t("header.work")}</Link>
        </Button>
        <Button variant={"ghost"}>
          <Link href="/contact">{t("header.contact")}</Link>
        </Button>
        <ChangeLanguage />
      </div>
    </div>
  )
}