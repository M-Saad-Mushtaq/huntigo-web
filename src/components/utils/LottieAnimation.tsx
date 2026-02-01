
import React from "react";
import Lottie from "lottie-react";

interface LottieAnimationProps {
  animationData: any; // Lottie animation data
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
}

const LottieAnimation = ({
  animationData,
  className = "",
  loop = true,
  autoplay = true,
  style = { width: "100%", height: "100%" },
}: LottieAnimationProps) => {
  if (!animationData) {
    return null; // Or a loading/fallback component
  }

  return (
    <div className={className} style={style}>
      <Lottie
        animationData={animationData}
        loop={loop}
        autoplay={autoplay}
        style={style}
        rendererSettings={{
          preserveAspectRatio: "xMidYMid slice",
        }}
      />
    </div>
  );
};

export default LottieAnimation;
