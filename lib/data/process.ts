export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export const process: ProcessStep[] = [
  { index: "01", title: "Anla", description: "İşi, hedefi, kullanıcıyı ve mevcut problemi anlamadan çözüm önermeyiz." },
  { index: "02", title: "Keskinleştir", description: "Ne söyleyeceğimizi, neyi göstereceğimizi ve neyin gerçekten önemli olduğunu belirleriz." },
  { index: "03", title: "Kur", description: "İçerik, tasarım, geliştirme ve veri katmanlarını aynı sistem içinde üretiriz." },
  { index: "04", title: "Ölç", description: "Yayına çıkmak bitiş çizgisi değildir. Kullanımı ve çıktıyı takip ederiz." },
  { index: "05", title: "İyileştir", description: "Gereken yerde tasarımı, içeriği veya sistemi yeniden ele alırız." },
];
