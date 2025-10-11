import Hero from "@/components/Hero/Hero";
import Booking from "@/components/Booking/Booking";

export default function Home() {
  return (
    <>
      <Hero 
        title="Cool session"
        subtitle="Additional type"
        duration="30 min"
        imageSrc="/images/hero.png"
      />
      <Booking />        
    </>
  )
}
