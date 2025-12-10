'use client'

import AvatarSlider from "@/components/avatarslider";
import PageHeader from "@/components/pageHeader";
import { useTranslation } from "react-i18next"
import data from "@/locales/data.json"
import { Button } from "../ui/button";
import { Download } from "lucide-react";

export default function HomepageComponent() {
  const imageProfile = data.avatar;
  const { t } = useTranslation()

  const avatars = Object.values(imageProfile || {});
  return (
    <div>
      <div className="flex flex-row justify-around w-[1600px] items-center">
        <div className="w-1/2 h-full text-2xl flex flex-col gap-16">
          <div className="h-[100px]">
            <PageHeader />
          </div>
          <div>{t("profile.description")}</div>
          <div className="flex flex-col gap-4">
            <div className="font-bold">
              {t("download.desc")}<br />
            </div>
            <div className="flex gap-8">
              <Button asChild variant={"download"}>
                <a href="/ResumeNatchapon.pdf" download >
                  <Download />{t("download.resume")}
                </a>
              </Button>
              <Button asChild variant={"download"}>
                <a href="/Portfolio.pdf" download >
                  <Download />{t("download.port")}
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div>
          <AvatarSlider
            avatars={avatars}
            imageDescription={data.imgDescription}
          />
        </div>
      </div>
    </div>
  );
}
