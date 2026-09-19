export type Service = {
  index: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    index: "01",
    title: "Web",
    description:
      "Sade, hızlı ve dönüştüren kurumsal siteler. Marka sisteminden koda, tasarımdan performansa tek elden üretim.",
  },
  {
    index: "02",
    title: "Veri",
    description:
      "Görünürlüğü ölçülebilir hâle getiren analiz altyapısı. Doğru sinyali bulup doğru kararı hızlandırıyoruz.",
  },
  {
    index: "03",
    title: "Dijital Üretim",
    description:
      "Sosyal medya ve yaratıcı içerik üretiminde tutarlı, sistemli ve markaya sadık bir üretim hattı.",
  },
];
