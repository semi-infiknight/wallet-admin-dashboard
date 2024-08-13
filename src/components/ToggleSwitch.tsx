import { motion, useCycle } from "framer-motion";
import { useMemo, useEffect } from "react";

type ToggleSwitchProps = {
  width: number;
  value: boolean;
  onChange: () => void;
};

const ToggleSwitch = ({ width, value, onChange }: ToggleSwitchProps) => {
  const [animate, cycle] = useCycle("off", "on");
  const height = useMemo(() => width * 0.55, [width]);

  useEffect(() => {
    if (value === true) {
      cycle(1);
    } else {
      cycle(0);
    }
  }, [value, cycle]);

  const handleClick = () => {
    onChange();
  };

  return (
    <motion.div
      className="relative flex items-center cursor-pointer rounded-full bg-red-500  border shadow-md"
      style={{ width: `${width}px`, height: `${height}px` }}
      onTapStart={handleClick}
      animate={animate}
    >
      <motion.div
        className="absolute rounded-full bg-green-400 shadow-lg"
        style={{ width: `${width}px`, height: `${height}px` }}
        variants={{ off: { scale: 0 }, on: { scale: 1 } }}
      ></motion.div>

      <motion.div
        className="absolute rounded-full bg-white border shadow-lg"
        style={{
          width: `${width * 0.44}px`,
          height: `${height * 0.8}px`,
          left: `${width * 0.01}px`,
        }}
        variants={{
          off: { x: `${width * 0.1}px` },
          on: { x: `${width * 0.9 - width * 0.44}px` },
        }}
      ></motion.div>
    </motion.div>
  );
};

export default ToggleSwitch;
