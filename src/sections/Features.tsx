import { Feature } from "@/components/Feature";

const features = [
  {
    title: "🟢 Starter — 50 €/lună",
    description: "Pentru afaceri mici sau freelanceri la început.",
    benefits: [
      "1 canal activ (Telegram sau WhatsApp)",
      "Până la 500 conversații/lună",
      "Răspunsuri AI standard",
      "Sistem de rezervări",
      "Dashboard simplu",
    ],
  },
  {
    title: "🟠 Pro — 100 €/lună ⭐️ Cel mai popular",
    description: "Pentru afaceri locale care vor automatizare eficientă.",
    benefits: [
      "Până la 3 canale (Telegram, WhatsApp, Website)",
      "3000 conversații/lună",
      "AI personalizat pentru afacerea ta",
      "Programare în calendar + SMS/email",
      "Formulare avansate + colectare date",
      "Dashboard cu statistici",
      "Suport prioritar",
    ],
  },
  {
    title: "🔴 Business — 200 €/lună",
    description: "Pentru rețele mici sau afaceri digitale avansate.",
    benefits: [
      "Canale și conversații nelimitate",
      "AI cu memorie + antrenare personalizată",
      "Integrare CRM/API",
      "Dashboard complet cu istoric",
      "Agent AI dedicat + suport 24/7",
    ],
  },
];

export const Features = () => {
  return (
    <section className="bg-black text-white py-[72px] md:py-24">
      <div className="container px-4">
        <h2 className="text-center font-bold text-5xl md:text-6xl tracking-tighter">
          Tot de ce ai nevoie
        </h2>
        <div className="max-w-xl mx-auto">
          <p className="text-center mt-5 text-xl text-white/70">
            Bucură-te acum de automatizarea afacerii tale cu ajutorul inteligenței artificiale
          </p>
          <p className="text-center mt-3 text-lg text-white/60 font-medium">
            🔧 Integrare unică — 100 € (plătită o singură dată)
          </p>
        </div>
        <div className="mt-16 flex flex-col md:flex-row gap-6">
          {features.map(({ title, description, benefits }) => (
            <Feature
              key={title}
              title={title}
              description={description}
              benefits={benefits}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
