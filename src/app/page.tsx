import { ActiveMinistries, ContactSection, FormMassSection, HeroSection, SchedulesSection} from "@/components";

export default function Home() {
  return (
    <div>
      {/* SECTION HERO */}
      <HeroSection />

      {/* SECTION SCHEDULE */}
      <SchedulesSection />

      {/* SECTION ACTIVE MINISTRIES */}
      <ActiveMinistries />

      {/* SECTION FORM-MASS */}
      <FormMassSection />

      {/* INFORMACION DE CONTACTO */}
      <ContactSection />
    </div>
  );
}
