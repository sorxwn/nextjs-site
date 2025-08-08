import { AccordionItem } from "@/components/AccordionItem";


const items = [
  {
    question: "Cu ce platforme poate fi integrat Bookdash?",
    answer:
      "Poți integra Bookdash cu Telegram, WhatsApp, webchat și alte API-uri populare.",
  },
  {
    question: "Cum funcționează abonamentele?",
    answer:
      "Plătești lunar în funcție de volumul de mesaje și de funcționalitățile activate.",
  },
  {
    question: "Pot personaliza răspunsurile botului?",
    answer:
      "Da, AI-ul poate fi antrenat sau adaptat pentru a reflecta stilul și nevoile afacerii tale.",
  },
  {
    question: "Este sigur pentru datele clienților mei?",
    answer:
      "Da. Toate datele sunt criptate, iar sistemul respectă standardele GDPR.",
  },
];

export const FAQs = () => {
  return (
    <section className="text-white py-[72px] md:py-24 bg-gradient-to-b from-[#5f2ca8] to-black">
      <div className="container">
        <h2 className="text-5xl md:text-6xl lg:max-w-[648px] mx-auto text-center font-bold tracking-tighter">Întrebări frecvente</h2>
        <div className="mt-12 max-w-[648px] mx-auto">
          {items.map(({ question, answer }) => (
            <AccordionItem key={question} question={question} answer={answer} />
          ))}
        </div>
      </div>
    </section>
  );
};
