/*
  QUADRANT LABS: ONE PLACE TO EDIT YOUR BUSINESS SETTINGS
  -------------------------------------------------------
  Every page on the site reads this file. Change a value here and it
  changes everywhere: contact details, payment buttons and the contact form.

  PAYMENT LINKS
  Create each one in Stripe (Dashboard > Payment Links > New) and paste the
  URL that starts with https://buy.stripe.com/ between the quotes.
  While a link is empty (""), its button says "Request an invoice" and opens
  an email to you instead, so nothing on the site is ever broken.
  See BUSINESS-PLAYBOOK.md for the exact settings for each link.

  CONTACT FORM
  Leave formEndpoint empty and the form opens the visitor's email app with
  the message filled in. To receive form submissions without email apps,
  create a free form at formspree.io (or web3forms.com) and paste its
  endpoint URL here.
*/
window.QL_CONFIG = {
  company: "Quadrant Labs",
  email: "tinoroumpos@gmail.com",
  phone: "(801) 865-1754",
  city: "Salt Lake City, Utah",

  formEndpoint: "",

  // Quadrant Labs: AI setup for firms
  // Deposits are 50% of the setup fee, paid after the client signs the plan.
  pay: {
    starterDeposit:  "",   // $750, one-time  (50% of $1,500 setup)
    practiceDeposit: "",   // $1,750, one-time (50% of $3,500 setup)
    fullDeposit:     "",   // $3,000, one-time (50% of $6,000 setup)
    starterSupport:  "",   // $250 / month subscription
    practiceSupport: "",   // $450 / month subscription
    fullSupport:     "",   // $750 / month subscription

    // Legacy Map: professional plans
    lmAdvisor: "",         // $79 / month subscription with a 60-day free trial
    lmEstate:  "",         // $1,500 / year subscription

    // Stripe customer portal: where clients update cards or cancel.
    // Stripe Dashboard > Settings > Billing > Customer portal > copy link.
    portal: ""
  },

  /*
    LEGACY MAP: BRANDED VERSIONS FOR FIRMS
    Each firm that subscribes gets its own link:
      legacy-map/map.html?firm=KEY
    The map then shows the firm's name and colour, fills in the firm as the
    family's advisor, and puts the firm on the downloaded map.
    Copy the "demo" entry, change the key and details, and send the firm its link.
    accent must be a colour like "#1d4ed8". logo is optional: a full https:// image URL.
  */
  firms: {
    demo: {
      name: "Summit Advisors",
      contact: "Priya Shah, financial advisor",
      phone: "(801) 555-0199",
      accent: "#1d4ed8",
      logo: ""
    }
  }
};
