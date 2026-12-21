/* Shop details and Telugu text. Edit this file for phone numbers, hours, address, Instagram, rates. */

/* ==========================================================
   1. SHOP SETTINGS  (edit these; nothing else is needed for
      contact details, hours or social links)
   ========================================================== */
const CONFIG = {
  name: "Ismail Jewellers",
  whatsapp: "919440772016",                       // digits only, with country code
  phones: ["+91 9440772016", "+91 8019874226", "+91 8978086583"],
  address: "D.No. 17/10, Y.V. Street, Kadapa, Andhra Pradesh, India",
  hours: "10:00 AM – 9:00 PM, all days",
  instagram: "",                                  // e.g. "https://instagram.com/yourshop"
  mapsEmbed: "",                                  // optional: verified Google Maps embed URL
  siteUrl: "",                                    // set to "https://yourdomain.com/" once hosted (end with /)
  gstPercent: 3,                                  // tax used in the price estimate
  liveRates: true,                                // live approximate rate line (hidden automatically when you fill in rates below)
  goldAddPerGram: 1500,                           // rupees added per gram (24K) on top of the international gold price converted to rupees
  silverAddPerGram: 0,                            // rupees added per gram on silver (0 = none)
  rates: { gold: "", silver: "", updated: "" }    // e.g. gold: "₹7,500 per gram (22K)", updated: "21 Dec 2026". Leave empty to hide.
};

/* Telugu-ready text. Add more keys to the HTML with data-i18n="key". */
const I18N = {
  en: {},
  te: {
    nav_collections: "కలెక్షన్స్", nav_bridal: "బ్రైడల్ కలెక్షన్", nav_about: "మా గురించి", nav_visit: "షోరూమ్ సందర్శించండి",
    btn_explore: "కలెక్షన్ చూడండి", btn_wa: "వాట్సాప్‌లో సంప్రదించండి", btn_visit: "షోరూమ్ సందర్శించండి"
  }
};

