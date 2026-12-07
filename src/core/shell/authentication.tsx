import { useAuthStore } from '@core/services/auth.store';
import { SignInDialog } from './sign-in-dialog';
import { UserMenu } from './user-menu';

export function Authentication() {
	const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
	return <div>{isAuthenticated ? <UserMenu /> : <SignInDialog />}</div>;
}
