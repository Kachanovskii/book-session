export interface ArrowProps extends React.SVGProps<SVGSVGElement> {
  direction?: "up" | "right" | "down" | "left";
  size?: number;
}

export interface SliderProps<T> {
  items?: T[];
  activeIndex?: number;
  onChange?: (index: number) => void;
  renderItem?: (item: T, isActive: boolean, index: number) => React.ReactNode;
  className?: string;
  scrollStep?: number; 
  children?: React.ReactNode;
}

export interface DayItem {
  date: Date;
}

export interface MonthSection {
  month: string;
  days: DayItem[];
}

export interface DateSliderProps {
  days: DayItem[];
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
}

export interface TimeSliderProps {
  times: string[];
  selectedTime: string | null;
  onSelectTime: (time: string) => void;
}

export interface HeroProps {
  title: string;
  subtitle?: string;
  duration?: string;
  imageSrc: string;
}