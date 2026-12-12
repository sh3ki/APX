import type { ImgHTMLAttributes } from 'react';

export default function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="/images/branding/apx%20logo.png"
            alt="APX Systems Logistics"
            {...props}
        />
    );
}
