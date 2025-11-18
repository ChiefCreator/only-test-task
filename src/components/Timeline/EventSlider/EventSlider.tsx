import { Swiper, SwiperSlide } from 'swiper/react';

import clsx from "clsx";
import { useRef, useState } from "react";
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { BaseComponent } from "../../../types/root/baseComponent";
import { Event } from "../types/event";
import styles from "./EventSlider.module.scss";
import EventSliderButton from "./EventSliderButton/EventSliderButton";
import EventSliderContent from "./EventSliderContent/EventSliderContent";

import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

interface EventSliderProps extends BaseComponent {
	data: Event[];
}

export default function EventSlider({ className, data }: EventSliderProps) {
	const [activeIndex, setActiveIndex] = useState(0);
	const swiperRef = useRef<SwiperType>(null);

	const slidesPerView = 3;

  return (
		<div className={clsx(styles.sliderWrapper, className)}>
			<div className={styles.container}>
				<Swiper
					pagination={{
						el: "#eventSliderPagination",
						clickable: true
					}}
					modules={[Pagination]}
					className={styles.slider}
    		  spaceBetween={80}
					breakpoints={{
  				  320: { slidesPerView: 1.5 },
  				  600: { slidesPerView: 2 },
  				  900: { slidesPerView: 3 },
  				}}
    		  slidesPerView={slidesPerView}

					onSwiper={swiper => swiperRef.current = swiper}
					onSlideChange={swiper => setActiveIndex(swiper.activeIndex)}
    		>
					{data.map((item, i) => (
						<SwiperSlide key={i} className={styles.slide}>
							<EventSliderContent {...item} />
						</SwiperSlide>
					))}
    		</Swiper>

				<div className={styles.buttons}>
					<EventSliderButton
						className={clsx(styles.button, styles.buttonPrev)}
						type="prev"
						isDisabled={activeIndex === 0}
						onClick={() => swiperRef.current?.slidePrev()}
					/>
	
					<EventSliderButton
						className={clsx(styles.button, styles.buttonNext)}
						type="next"
						isDisabled={activeIndex === data.length - slidesPerView}
						onClick={() => swiperRef.current?.slideNext()}
					/>
				</div>
			</div>
		</div>
  );
};