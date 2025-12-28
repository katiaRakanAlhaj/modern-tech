import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { useTranslation } from "react-i18next";
import i18next from "i18next";
import { getContactInfo } from "./getContactInfo";
import SocialIcons from "./socialIcon";
import { useContactUs } from "../hooks/useContact";
import { useForm } from "react-hook-form";
import { getContactSchema } from "./contactSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ContactSection = ({ contactDataInfo }) => {
  const { t } = useTranslation();
  const contactInfo = getContactInfo(t, contactDataInfo);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(getContactSchema(t)),
  });

  const { mutate, isPending, isSuccess, isError } = useContactUs();
  const onSubmit = (formData) => {
    mutate(formData, {
      onSuccess: () => {
        reset();
        toast.success(t("Data sent successfully!"), {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
      },
      onError: () => {
        toast.error(t("Failed to send message. Please try again."), {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
      },
    });
  };
  return (
    <div className="container1 mx-auto mt-[5rem]">
      <ToastContainer />
      <div className="grid lg:grid-cols-2 lg:gap-y-0 gap-y-8 gap-x-8">
        {/* first column */}
        <div className="space-y-5 flex justify-center flex-col">
          <div className="font-[700] lg:text-[3rem] md:text-[1.5rem] text-[1.5rem] text-[#0D0D0D]">
            {t("Contact us")}
          </div>
          {contactInfo?.map((contact, index) => (
            <div className="flex items-center gap-x-4" key={index}>
              <div className="w-[3rem] h-[3rem] flex justify-center items-center border border-primary rounded-full">
                <img
                  className={`w-[${contact.width}] h-[${contact.height}] object-cover`}
                  src={contact.image}
                  alt={contact.title}
                />
              </div>
              <div className="flex flex-col">
                <p className="text-[#0D0D0D] font-[700] text-[1.3rem]">{contact.title}</p>
                <p className="text-[#808080] text-[1.2rem]">{contact.subtitle}</p>
              </div>
            </div>
          ))}
          <div className="w-full h-[0.1rem] bg-[#D6D6D6]"></div>
          <div className="flex gap-x-8">
            <p className="lg:text-[1.7rem] text-[0.8rem] font-[700] text-[#0D0D0D]">
              {t("Follow Us")}
            </p>
            <SocialIcons
              containerWidth="2.5rem"
              containerHeight="2.5rem"
              iconWidth="1rem"
              iconHeight="1rem"
              contactDataInfo={contactDataInfo}
            />
            {/* Use the new component here */}
          </div>
        </div>
        {/* second column */}
        <div className="w-full h-[36rem] bg-[#F9F9FB] p-8 rounded-3xl">
          <h1 className="text-[#0D0D0D] text-[1.7rem] font-[700] mb-[3rem]">
            {t("Leave Us Your Info.")}
          </h1>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
            noValidate
          >
            <input
              {...register("name")}
              placeholder={t("Your Name")}
              className="w-full h-[3rem] rounded-lg px-[1rem] border border-[#D6D6D6] focus:border-primary focus:outline-none"
              type="text"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}

            <input
              {...register("email")}
              placeholder={t("Email Address")}
              className="w-full h-[3rem] rounded-lg px-[1rem] border border-[#D6D6D6] focus:border-primary focus:outline-none"
              type="text"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}

            <textarea
              {...register("message")}
              placeholder={t("Comment")}
              className="w-full h-[10rem] py-[1rem] rounded-lg px-[1rem] border border-[#D6D6D6] focus:border-primary focus:outline-none"
              type="text"
            />
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message.message}</p>
            )}
            <button
              type="submit"
              className="w-[12rem] h-[3rem] font-[400] text-[1.2rem] text-white rounded-full bg-primary flex items-center justify-center gap-x-2"
              disabled={isPending}
            >
              {isPending ? (
                <div className="loader border-2 border-white border-t-transparent rounded-full w-5 h-5 animate-spin"></div>
              ) : (
                <>
                  <p>{t("Send Message")}</p>
                  <icon className="text-[1.2rem]">
                    {i18next.language == "en" ? (
                      <BsArrowRight />
                    ) : (
                      <BsArrowLeft />
                    )}
                  </icon>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default ContactSection;
