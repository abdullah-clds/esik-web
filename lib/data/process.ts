export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export const process: ProcessStep[] = [
  { index: "01", title: "Anla", description: "Markayı, hedefi ve kısıtları netleştiririz." },
  { index: "02", title: "Kur", description: "Sistemi; tasarımı, kodu ve veriyi birlikte inşa ederiz." },
  { index: "03", title: "Ölç", description: "Gerçek kullanıcı verisiyle etkiyi doğrularız." },
  { index: "04", title: "İyileştir", description: "Sonuçlara göre sürekli, ölçülü olarak geliştiririz." },
];
