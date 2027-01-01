import Swiper from "./Swiper.vue";
import SwiperButtons from "./SwiperButtons.vue";

export interface SwiperProps {
  autoplay?: boolean;
  interval?: number;
  duration?: number;
  cardDuration?: number;
  card?: boolean;
  scale?: number;
  pauseOnHover?: boolean;
}

export default Swiper;

export { SwiperButtons };
