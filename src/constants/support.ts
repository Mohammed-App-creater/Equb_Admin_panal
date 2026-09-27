/**
 * Support contact used by the Login page and Sidebar.
 * Change it here and every "Contact Support" link updates.
 */
export const SUPPORT_EMAIL = "support@equblink.com";

export const SUPPORT_MAILTO = `mailto:${SUPPORT_EMAIL}`;

export const PASSWORD_RESET_MAILTO =
  `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Owner panel password reset")}` +
  `&body=${encodeURIComponent("Please reset the password for my owner account. Phone number: ")}`;
