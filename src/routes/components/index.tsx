import { Navigate } from 'react-router';

/** `/components` redirects to the first category (Angular `redirectTo: 'alert'`). */
export default function ComponentsIndex() {
	return <Navigate to="/components/alert" replace />;
}
