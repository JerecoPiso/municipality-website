import { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (


        <main >
            {children} {/* <- This will render dashboard page content */}
        </main>
    );
}