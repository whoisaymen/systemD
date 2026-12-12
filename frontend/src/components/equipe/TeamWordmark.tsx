interface TeamWordmarkProps {
	fill?: string
	stroke?: string
	strokeWidth: number
	transform: string
}

export default function TeamWordmark({
	fill,
	stroke,
	strokeWidth,
	transform,
}: TeamWordmarkProps) {
	return (
		<g
			transform={transform}
			fill={fill}
			fillRule="evenodd"
			stroke={stroke}
			strokeWidth={strokeWidth}
			strokeLinejoin="round"
			paintOrder="stroke fill"
		>
			{/* Draw from the right so each letter tucks behind its predecessor. */}
			{/* M */}
			<path
				d="M0 23.25L8.78 0H24.1L27.5 11.35L39.45 0H55.6L46.82 23.25H34.05L39.1 9.85L25.62 22H20.62L16.74 10L11.72 23.25Z"
				transform="translate(98.5 0)"
			/>
			{/* A */}
			<path
				d="M0 23.25L22.65 0H39.85L43.54 23.25H30.09L29.94 18.6H18.65L14.64 23.25ZM22.58 13.49H29.79L29.55 5.61Z"
				transform="translate(58.5 0)"
			/>
			{/* E */}
			<path
				d="M0 23.25L8.78 0H40.57L38.28 6.02H19.86L18.77 8.91H33.34L31.28 14.48H16.7L15.67 17.23H34.43L32.14 23.25Z"
				transform="translate(28 0)"
			/>
			{/* T */}
			<path d="M2.4 0H38L35.6 6.3H24.2L17.6 23.3H4.2L10.9 6.3H0Z" />
		</g>
	)
}
