import ConfirmButton from "@/components/ConfirmButton/ConfirmButton";
import DateSlider from "@/components/DateSlider/DateSlider";
import Hero from "@/components/Hero/Hero";
import Info from "@/components/Info/Info";
import PanelWrapper from "@/components/PanelWrapper/PanelWrapper";
import TimeSlider from "@/components/TimeSlider/TimeSlider";

export default function Home() {
  const today = new Date();
  const days = Array.from({ length: 30 }, (_, i) => ({
    date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + i),
  }));

  const times = ["1:00 PM", "10:00", "11:00", "12:00", "13:00", "09:00", "10:00", "11:00", "12:00", "13:00"];

  return (
    <>
      <Hero />
      <PanelWrapper>
        <Info />
        <DateSlider days={days} />
        <TimeSlider times={times} />
        <ConfirmButton disabled={false} />
      </PanelWrapper>
    </>
  )
}
