import address from "../../../assets/images/adressIcon.png";
import phone from "../../../assets/images/phonrIcon.png";
import email from "../../../assets/images/emailIcon.png";
export const getContactInfo = (t, contactDataInfo) => [
  {
    image: address,
    title: t("Address"),
    subtitle: contactDataInfo?.data?.address,
    width: "2rem",
    height: "2rem",
  },
  {
    image: phone,
    title: t("Contact Details"),
    subtitle: contactDataInfo?.data?.phone_number,
    width: "1.5rem",
    height: "1.5rem",
  },
  {
    image: email,
    title: t("Email Us"),
    subtitle: contactDataInfo?.data?.email,
    width: "1.4rem",
    height: "1.5rem",
  },
];
