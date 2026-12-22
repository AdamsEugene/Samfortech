/** The business's real contact details, in one place. */
export const PHONE = "054 865 5747";
export const PHONE_HREF = "tel:+233548655747";
export const EMAIL = "samfortech12@gmail.com";
export const PLACE = "Accra, Ghana";
export const whatsapp = (text = "Hello SamforTech, I'd like to book a free site survey.") =>
  `https://wa.me/233548655747?text=${encodeURIComponent(text)}`;
