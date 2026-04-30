import Svg, { Path } from 'react-native-svg';

export default function Wave({ position = 'top' }) {
  const isBottom = position === 'bottom';

  return (
    <Svg
      height="280"
      width="100%"
      viewBox="0 0 1440 320"
      style={{
        position: 'absolute',
        top: isBottom ? undefined : 0,
        bottom: isBottom ? 0 : undefined,
        transform: [{ rotate: isBottom ? '180deg' : '0deg' }],
      }}
    >
      <Path
        fill="#ffffff"
        d="M0,140 C300,260 1100,40 1440,140 L1440,0 L0,0 Z"
      />
    </Svg>
  );
}