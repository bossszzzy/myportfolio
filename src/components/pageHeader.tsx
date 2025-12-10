"use client";

import Typewriter from "typewriter-effect";
import { useTranslation } from "react-i18next";

export default function PageHeader() {
  const { t, i18n } = useTranslation()
  const role = t("pageHeader.hello")
  const name = t("pageHeader.name")
  return (
    <div className="text-6xl">
      <Typewriter
        key={i18n.language}
        options={{ delay: 50, autoStart: true, loop: false }}
        onInit={(typewriter) => {
          typewriter
            .typeString(role)
            .pauseFor(200)
            .typeString(
              `<br><span class='text-4xl font-normal'>
          ${name}
        </span>`
            )
            .callFunction(() => {
              const cursor = document.querySelector(".Typewriter__cursor");
              if (cursor instanceof HTMLElement) cursor.style.display = "none";
            })
            .start()
        }}
      />
    </div>
  );
}
