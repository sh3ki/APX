import type { ImgHTMLAttributes } from 'react';

export default function AppLogoIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            src="/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png"
            alt="CARGOSPACE BOOKING"
            {...props}
        />
    );
}
