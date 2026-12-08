import { Footer } from '@core/shell/footer';
import { Outlet } from 'react-router';

export function CompLayout() {
	return (
		<>
			<div className="relative mx-auto w-full max-w-7xl">
				<div className="mx-auto max-w-[1200px] grow">
					<Outlet />
				</div>
			</div>
			<Footer />
		</>
	);
}
