import facebook from "../../../assets/images/facebbok2.png";
import instegram from "../../../assets/images/instgram2.png";
import linked from "../../../assets/images/linked2.png";
import twitter from "../../../assets/images/twitter2.png";

const socialIcons = [
  { name: "facebook", icon: facebook },
  { name: "instagram", icon: instegram },
  { name: "twitter", icon: twitter },
  { name: "linkedin", icon: linked },
];

const SocialIcons = ({
  contactDataInfo,
  containerWidth,
  containerHeight,
  iconWidth,
  iconHeight,
}) => {
  if (!contactDataInfo?.data) return null;

  const socialLinks = {
    facebook: contactDataInfo.data.facebook,
    instagram: contactDataInfo.data.instagram,
    twitter: contactDataInfo.data.x,
    linkedin: contactDataInfo.data.linkedin,
  };

  // Filter only the ones with actual links
  const validIcons = socialIcons.filter((social) => !!socialLinks[social.name]);

  // If no links exist, render nothing
  if (validIcons.length === 0) return null;

  return (
    <div className="flex gap-x-8">
      {validIcons.map((social, index) => (
        <div className="flex gap-x-2" key={index}>
          <a
            href={socialLinks[social.name]}
            target="_blank"
            rel="noopener noreferrer"
            style={{ width: containerWidth, height: containerHeight }}
            className="rounded-full border border-[#0D0D0D] flex items-center justify-center cursor-pointer"
          >
            <img
              style={{ width: iconWidth, height: iconHeight }}
              src={social.icon}
              alt={`${social.name} icon`}
            />
          </a>
        </div>
      ))}
    </div>
  );
};

export default SocialIcons;
