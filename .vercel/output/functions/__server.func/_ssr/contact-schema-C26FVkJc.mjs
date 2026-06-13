import { o as objectType, s as stringType, e as enumType } from "../_libs/zod.mjs";
const contactFormSchema = objectType({
  name: stringType().trim().min(2, "Please enter your name").max(80),
  phone: stringType().trim().min(7, "Enter a valid phone number").max(20),
  email: stringType().trim().email("Enter a valid email").max(120),
  interest: enumType(["study", "visit", "immigration", "other"]),
  message: stringType().trim().max(1e3).optional()
});
const interestLabels = {
  study: "Study Abroad",
  visit: "Visit Visa",
  immigration: "Immigration Consultancy",
  other: "Other"
};
export {
  contactFormSchema as c,
  interestLabels as i
};
