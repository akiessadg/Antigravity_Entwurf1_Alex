const GradientDivider = () => {
  return (
    <div
      className="w-full h-1"
      style={{
        background: `linear-gradient(
          to right,
          hsl(185, 100%, 45%) 0%,
          hsl(185, 100%, 45%) 25%,
          hsl(80, 100%, 40%) 25%,
          hsl(80, 100%, 40%) 50%,
          hsl(28, 100%, 55%) 50%,
          hsl(28, 100%, 55%) 75%,
          hsl(335, 85%, 45%) 75%,
          hsl(335, 85%, 45%) 100%
        )`,
      }}
    />
  );
};

export default GradientDivider;
