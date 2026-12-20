/* ========= CONTENU CENTRALISÉ : modifie ici, tout le site se met à jour ========= */
window.SITE = {
  name: "OlympFruits",
  domain: "olympfruits.com",
  country: "Côte d'Ivoire",
  whatsapp: "2250565964684",
  whatsappDisplay: "+225 05 65 96 46 84",
  email: "olympfruits@gmailcom",   // adresse à créer ; en attendant, tu peux mettre une adresse Gmail dédiée
  social: { facebook: "", linkedin: "", instagram: "" }, // TODO : liens (laisser vide = masqué)
  // Photo et présentation du gérant (page About). Photo : assets/images/manager.jpg. bio : facultative (vide = masquée).
  manager: { name: "GOLI koko Prosper", bio: "" },
  // Mentions légales : à compléter avec tes vraies informations (laisser vide = "[…]" affiché)
  legal: { companyName: "OlympFruits", status: "TEE", registration: "", manager: "GOLI Koko Prosper", address: "Abidjan, Côte-d'ivoire" },
  // Envoi des formulaires par e-mail (gratuit). Laisser vide = envoi par WhatsApp (message prérempli).
  // Exemple Formspree : "https://formspree.io/f/xxxxxxx"   |   Web3Forms : "https://api.web3forms.com/submit" + clé dans formAccessKey
  formEndpoint: "",
  formAccessKey: "",
  // Produits : nom, fichier image (assets/images/), disponibilité modifiable
  products: [
    { id: "pineapple", cat: "fruit", img: "pineapple.jpg", availability: "toConfirm" },
    { id: "mango", cat: "fruit", img: "mango.jpg",     availability: "toConfirm" },
    { id: "coconut", cat: "fruit", img: "coconut.jpg",   availability: "toConfirm" },
    { id: "banana", cat: "fruit", img: "banana.jpg",    availability: "toConfirm" },
    { id: "fruits", cat: "fruit", img: "fruits.jpg",    availability: "toConfirm" },
    { id: "vegetables", cat: "vegetable", img: "vegetables.jpg",availability: "toConfirm" },
    { id: "cassava", cat: "tuber", img: "cassava.jpg", availability: "toConfirm" },
    { id: "yam", cat: "tuber", img: "yam.jpg", availability: "toConfirm" },
    { id: "sweetpotato", cat: "tuber", img: "sweetpotato.jpg", availability: "toConfirm" },
    { id: "taro", cat: "tuber", img: "taro.jpg", availability: "toConfirm" }
  ]
};
