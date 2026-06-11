<template>
  <div class="container">
    <!-- Language Switch -->
    <div class="lang-switch">
    <div class="toggle-switch" @click="toggleLang">
        <div class="slider" :class="{ ar: locale === 'ar' }">
        <span class="label en">EN</span>
        <span class="label ar">AR</span>
        </div>
    </div>
    </div>

    <form @submit.prevent="handleSubmit" class="form">
      <h2>{{ $t("title") }}</h2>
    
      <!-- Name -->
      <div class="field">
        <input
          v-model="name"
          type="text"
          :placeholder="$t('name')"
          @input="validate"
          :class="{ invalid: errors.name }"
        />
        <span class="error" v-if="errors.name">{{ errors.name }}</span>
      </div>

      <!-- Email -->
      <div class="field">
        <input
          v-model="email"
          type="email"
          :placeholder="$t('email')"
          @input="validate"
          :class="{ invalid: errors.email }"
        />
        <span class="error" v-if="errors.email">{{ errors.email }}</span>
      </div>

      <!-- Password -->
      <div class="field password-field">
        <input
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          :placeholder="$t('password')"
          @input="validate"
          :class="{ invalid: errors.password }"
        />
        <span class="toggle" @click="showPassword = !showPassword">
          {{ showPassword ? "✕" : "👁" }}
        </span>
        <span class="error" v-if="errors.password">{{ errors.password }}</span>
      </div>

      <!-- Confirm Password -->
      <div class="field password-field">
        <input
          v-model="confirmPassword"
          :type="showConfirm ? 'text' : 'password'"
          :placeholder="$t('confirmPassword')"
          @input="validate"
          :class="{ invalid: errors.confirmPassword }"
        />
        <span class="toggle" @click="showConfirm = !showConfirm">
          {{ showConfirm ? "✕" : "👁"}}
        </span>
        <span class="error" v-if="errors.confirmPassword">
          {{ errors.confirmPassword }}
        </span>
      </div>

      <button :disabled="!isValid">{{ $t("button") }}</button>

      <p v-if="success" class="success">{{ $t("success") }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useI18n } from "vue-i18n";

const { locale } = useI18n();

const name = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref("");

const showPassword = ref(false);
const showConfirm = ref(false);

const errors = ref({});
const success = ref(false);

const toggleLang = () => {
  locale.value = locale.value === "en" ? "ar" : "en";

  document.documentElement.dir =
    locale.value === "ar" ? "rtl" : "ltr";
};

watch(locale, (val) => {
  document.documentElement.dir = val === "ar" ? "rtl" : "ltr";
});

const validate = () => {
  const e = {};

  if (!name.value) {
    e.name = locale.value === "ar" ? "الاسم مطلوب" : "Name is required";
  }

  if (!email.value) {
    e.email = locale.value === "ar" ? "البريد مطلوب" : "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(email.value)) {
    e.email = locale.value === "ar" ? "بريد غير صحيح" : "Invalid email";
  }

  if (!password.value) {
    e.password =
      locale.value === "ar" ? "كلمة المرور مطلوبة" : "Password is required";
  } else if (password.value.length < 6) {
    e.password =
      locale.value === "ar" ? "6 أحرف على الأقل" : "Minimum 6 characters";
  }

  if (!confirmPassword.value) {
    e.confirmPassword =
      locale.value === "ar"
        ? "تأكيد كلمة المرور مطلوب"
        : "Confirm your password";
  } else if (password.value !== confirmPassword.value) {
    e.confirmPassword =
      locale.value === "ar"
        ? "كلمات المرور غير متطابقة"
        : "Passwords do not match";
  }

  errors.value = e;
};

const isValid = computed(() => {
  return (
    name.value &&
    email.value &&
    password.value &&
    confirmPassword.value &&
    Object.keys(errors.value).length === 0
  );
});

const handleSubmit = () => {
  validate();

  if (isValid.value) {
    success.value = true;
  }
};
</script>

