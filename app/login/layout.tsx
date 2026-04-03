import { ReactNode } from 'react';

export default function LoginLayout({ children }: { children: ReactNode }) {
    return (

        <main style={{ flex: 1, padding: '1rem' }}>
            {children} {/* <- This will render dashboard page content */}
        </main>
    );
}