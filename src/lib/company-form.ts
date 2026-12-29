export type CompanyField = { key: string; label: string; placeholder: string; value: string; type?: string; options?: string[] };

export const companyFields: CompanyField[] = [
  { key: "name", label: "Şirkətin rəsmi adı *", placeholder: "Şirkətin hüquqi adını daxil edin", value: "Nexa Studio MMC" },
  { key: "voen", label: "VÖEN *", placeholder: "10 rəqəmli VÖEN", value: "1234567890" },
  { key: "sector", label: "Fəaliyyət sahəsi *", placeholder: "Sahəni seçin", value: "İnformasiya texnologiyaları", options: ["İnformasiya texnologiyaları", "Satış və xidmət", "Maliyyə", "Logistika", "Marketinq"] },
  { key: "size", label: "İşçi sayı *", placeholder: "İşçi sayını seçin", value: "11–50 əməkdaş", options: ["1–10 əməkdaş", "11–50 əməkdaş", "51–200 əməkdaş", "200+ əməkdaş"] },
  { key: "city", label: "Şəhər / rayon *", placeholder: "Şəhər və rayonu seçin", value: "Bakı, Yasamal", options: ["Bakı, Yasamal", "Bakı, Nərimanov", "Bakı, Nəsimi", "Bakı, Səbail", "Bakı, Xətai", "Sumqayıt", "Gəncə"] },
  { key: "address", label: "Hüquqi ünvan *", placeholder: "Küçə, bina, ofis", value: "Nümunə ünvanı, Bakı" },
  { key: "phone", label: "Şirkətin telefon nömrəsi *", placeholder: "+994 __ ___ __ __", value: "+994 12 000 00 00", type: "tel" },
  { key: "email", label: "Şirkətin e-poçtu *", placeholder: "info@sirket.az", value: "info@example.com", type: "email" },
];

export const contactFields: CompanyField[] = [
  { key: "person", label: "Ad və soyad *", placeholder: "Ad və soyadınızı daxil edin", value: "Aysel Məmmədova" },
  { key: "position", label: "Vəzifə *", placeholder: "Məsələn, HR menecer", value: "HR menecer" },
  { key: "personPhone", label: "Əlaqə nömrəsi *", placeholder: "+994 __ ___ __ __", value: "+994 50 000 00 00", type: "tel" },
  { key: "personEmail", label: "E-poçt *", placeholder: "ad@sirket.az", value: "hr@example.com", type: "email" },
];

export type CompanyValues = Record<string, string>;
export const allFields = [...companyFields, ...contactFields];
export const sampleCompany: CompanyValues = Object.fromEntries(allFields.map((f) => [f.key, f.value]));
export const isFilled = (v: CompanyValues, key: string) => !!v[key]?.trim();
export const filledCount = (v: CompanyValues) => allFields.filter((f) => isFilled(v, f.key)).length;
