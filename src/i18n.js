import { createI18n } from "vue-i18n";

const messages = {
  en: {
    title: "Create Account",
    name: "Full Name",
    email: "Email Address",
    password: "Password",
    confirmPassword: "Confirm Password",
    button: "Register",
    success: "Registration successful!",
  },
  ar: {
    title: "إنشاء حساب",
    name: "الاسم الكامل",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    confirmPassword: "تأكيد كلمة المرور",
    button: "تسجيل",
    success: "تم التسجيل بنجاح!",
  },
};

const i18n = createI18n({
  locale: "en", 
  fallbackLocale: "en",
  messages,
});

export default i18n;