export type CompanyField = { key: string; label: string; placeholder: string; type?: string; options?: string[] };

export const companyFields: CompanyField[] = [
  { key: "name", label: "Şirkətin rəsmi adı *", placeholder: "Şirkətin hüquqi adını daxil edin" },
  { key: "voen", label: "VÖEN *", placeholder: "10 rəqəmli VÖEN" },
  { key: "sector", label: "Fəaliyyət sahəsi *", placeholder: "Sahəni seçin", options: ["İnformasiya texnologiyaları", "Satış və xidmət", "Maliyyə", "Logistika", "Marketinq"] },
  { key: "size", label: "İşçi sayı *", placeholder: "İşçi sayını seçin", options: ["1–10 əməkdaş", "11–50 əməkdaş", "51–200 əməkdaş", "200+ əməkdaş"] },
  { key: "city", label: "Şəhər / rayon *", placeholder: "Şəhər və rayonu seçin", options: ["Bakı, Yasamal", "Bakı, Nərimanov", "Bakı, Nəsimi", "Bakı, Səbail", "Bakı, Xətai", "Sumqayıt", "Gəncə"] },
  { key: "address", label: "Hüquqi ünvan *", placeholder: "Küçə, bina, ofis" },
  { key: "phone", label: "Şirkətin telefon nömrəsi *", placeholder: "+994 __ ___ __ __", type: "tel" },
  { key: "email", label: "Şirkətin e-poçtu *", placeholder: "info@sirket.az", type: "email" },
];

export const contactFields: CompanyField[] = [
  { key: "person", label: "Ad və soyad *", placeholder: "Ad və soyadınızı daxil edin" },
  { key: "position", label: "Vəzifə *", placeholder: "Məsələn, HR menecer" },
  { key: "personPhone", label: "Əlaqə nömrəsi *", placeholder: "+994 __ ___ __ __", type: "tel" },
  { key: "personEmail", label: "E-poçt *", placeholder: "ad@sirket.az", type: "email" },
];

export type CompanyValues = Record<string, string>;
export const allFields = [...companyFields, ...contactFields];
export const isFilled = (v: CompanyValues, key: string) => !!v[key]?.trim();
export const filledCount = (v: CompanyValues) => allFields.filter((f) => isFilled(v, f.key)).length;
