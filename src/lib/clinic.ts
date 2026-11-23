export const DIET_SITE_URL = "https://diet.ilsanhan.com";
export const CLINIC_DOCTORS_URL = "https://www.ilsanhan.com/doctor";
export const CLINIC_SCHEDULE_URL = CLINIC_DOCTORS_URL + "#weekly-schedule";
export const CLINIC_HOLIDAYS_URL = "https://www.ilsanhan.com/contact#holiday-schedule";
export const DIET_PROGRAM_URL = "https://www.ilsanhan.com/diet/program";
export const KAKAO_CHAT_URL = "https://pf.kakao.com/_eXXun/chat";
export const TELEHEALTH_FORM_URL = "https://forms.gle/x6ZoNh6zmnbpmsSAA";

type ClinicDoctor = {
  name: string;
  slug: string;
  image: string;
  prescribesGambihwan: boolean;
};

export const clinicDoctors: ClinicDoctor[] = [
  { name: "장경진", slug: "jang-kyungjin", image: "/images/doctor-1.JPG", prescribesGambihwan: true },
  { name: "남태훈", slug: "nam-taehoon", image: "/images/doctor-2.JPG", prescribesGambihwan: true },
  { name: "박건희", slug: "park-gunhee", image: "/images/doctor-3.png", prescribesGambihwan: true },
  { name: "강민석", slug: "kang-minseok", image: "/images/doctor-4.jpg", prescribesGambihwan: true },
  { name: "박동석", slug: "park-dongseok", image: "/images/doctor-5.png", prescribesGambihwan: true },
  { name: "이명주", slug: "lee-myungju", image: "/images/doctor-6.png", prescribesGambihwan: true },
  { name: "오서혜", slug: "oh-seohye", image: "/images/doctor-7.webp", prescribesGambihwan: true },
];

export const dietDoctors = clinicDoctors.filter((doctor) => doctor.prescribesGambihwan);
