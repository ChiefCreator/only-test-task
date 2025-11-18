import gsap from "gsap";
import { useEffect, useRef } from "react";
import { BaseComponent } from "../../types/root/baseComponent";

interface AnimatedNumberProps extends BaseComponent {
  value: number;
  duration?: number;
};

export default function AnimatedNumber({ className, value, duration = .6 }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
		const el = ref.current;
		const tween = tweenRef.current;

    if (!el) return;

    tween?.kill();

    const start = Number(el.innerText ?? 0);
		const obj = { value: start };

    tweenRef.current = gsap.fromTo(
      obj,
			{ value: start },
      {
				value,
				duration,
				ease: "power2.out",
        onUpdate() {
          if (el) {
            el.innerText = obj.value.toFixed(0);
          }
        }
      }
    );
  }, [value, duration]);

  return <span className={className} ref={ref}></span>;
}
