import express from "express";
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const SITE_URL = "https://ascendaweb.com/";
const WHATSAPP_URL = "https://wa.me/5585997712771";

const emailRouting = {
  "rayanne@tarara.com": {
    route: "whatsapp",
    redirect: `${WHATSAPP_URL}?text=Olá%20Rayanne,%20vim%20pelo%20formulário.`,
    destination: "WhatsApp"
  },

  "teste@tarara.com": {
    route: "site",
    redirect: SITE_URL,
    destination: "Site"
  }
};

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.post("/lead", (req, res) => {

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success:false,
      error:"Name and email required"
    });
  }

  const normalizedEmail = email.toLowerCase().trim();

  const route = emailRouting[normalizedEmail] || {
    route:"site",
    redirect:SITE_URL,
    destination:"Site"
  };

  res.json({
    success:true,
    name,
    email:normalizedEmail,
    destination:route.destination,
    redirect:route.redirect
  });

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});