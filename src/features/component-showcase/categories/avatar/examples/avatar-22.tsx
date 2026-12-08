import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Avatar22() {
	return (
		<div>
			<div className="flex -space-x-4.5">
				<div className="group/avatar relative">
					<div className="transition-transform duration-100 group-hover/avatar:-translate-y-5 motion-reduce:transition-none">
						<svg
							className="absolute -top-2.5 -left-2.5 z-0 opacity-0 group-hover/avatar:opacity-100"
							viewBox="0 0 500 500">
							<path
								id="curve"
								fill="transparent"
								d="M73.2,148.6c4-6.1,65.5-96.8,178.6-95.6c111.3,1.2,170.8,90.3,175.1,97"
							/>
							<text
								className="fill-foreground"
								width="500"
								style={{ fontSize: '60px', fontFamily: "'Poppins', sans-serif", fontWeight: '600' }}>
								<textPath xlinkHref="#curve">mathilde</textPath>
							</text>
						</svg>
						<Avatar className="border-background size-14 border-2">
							<AvatarImage src="/assets/avatars/mathilde-lewis.png" alt="Mathilde Lewis" />
							<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
						</Avatar>
					</div>
				</div>
				<div className="group/avatar relative">
					<div className="transition-transform duration-100 group-hover/avatar:-translate-y-5 motion-reduce:transition-none">
						<svg
							className="absolute -top-2.5 -left-2.5 z-0 opacity-0 group-hover/avatar:opacity-100"
							viewBox="0 0 500 500">
							<path
								id="curve"
								fill="transparent"
								d="M73.2,148.6c4-6.1,65.5-96.8,178.6-95.6c111.3,1.2,170.8,90.3,175.1,97"
							/>
							<text
								className="fill-foreground"
								width="500"
								style={{ fontSize: '60px', fontFamily: "'Poppins', sans-serif", fontWeight: '600' }}>
								<textPath xlinkHref="#curve">alan</textPath>
							</text>
						</svg>
						<Avatar className="border-background size-14 border-2">
							<AvatarImage src="/assets/avatars/alan-cooper.png" alt="Alan Cooper" />
							<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
						</Avatar>
					</div>
				</div>
				<div className="group/avatar relative">
					<div className="transition-transform duration-100 group-hover/avatar:-translate-y-5 motion-reduce:transition-none">
						<svg
							className="absolute -top-2.5 -left-2.5 z-0 opacity-0 group-hover/avatar:opacity-100"
							viewBox="0 0 500 500">
							<path
								id="curve"
								fill="transparent"
								d="M73.2,148.6c4-6.1,65.5-96.8,178.6-95.6c111.3,1.2,170.8,90.3,175.1,97"
							/>
							<text
								className="fill-foreground"
								width="500"
								style={{ fontSize: '60px', fontFamily: "'Poppins', sans-serif", fontWeight: '600' }}>
								<textPath xlinkHref="#curve">skylar</textPath>
							</text>
						</svg>
						<Avatar className="border-background size-14 border-2">
							<AvatarImage src="/assets/avatars/skylar-dias.png" alt="Skylar Dias" />
							<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
						</Avatar>
					</div>
				</div>
				<div className="group/avatar relative">
					<div className="transition-transform duration-100 group-hover/avatar:-translate-y-5 motion-reduce:transition-none">
						<svg
							className="absolute -top-2.5 -left-2.5 z-0 opacity-0 group-hover/avatar:opacity-100"
							viewBox="0 0 500 500">
							<path
								id="curve"
								fill="transparent"
								d="M73.2,148.6c4-6.1,65.5-96.8,178.6-95.6c111.3,1.2,170.8,90.3,175.1,97"
							/>
							<text
								className="fill-foreground"
								width="500"
								style={{ fontSize: '60px', fontFamily: "'Poppins', sans-serif", fontWeight: '600' }}>
								<textPath xlinkHref="#curve">alexis</textPath>
							</text>
						</svg>
						<Avatar className="border-background size-14 border-2">
							<AvatarImage src="/assets/avatars/alexis-sears.png" alt="Alexis Sears" />
							<AvatarFallback className="bg-primary text-primary-foreground">ML</AvatarFallback>
						</Avatar>
					</div>
				</div>
			</div>
		</div>
	);
}
