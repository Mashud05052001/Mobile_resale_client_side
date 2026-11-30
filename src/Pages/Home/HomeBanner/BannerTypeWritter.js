import React from 'react';
import { Typewriter } from 'react-simple-typewriter'

const BannerTypeWritter = () => (
    <p>
        <Typewriter
            words={[
                'Buy pre-owned phones from verified sellers near you.',
                'Every listing shows real condition and months of use.',
                'List your old phone in under two minutes.',
                'Promote your listing to reach more buyers.',
            ]}
            loop={0}
            cursor
            cursorStyle='|'
            typeSpeed={35}
            deleteSpeed={20}
            delaySpeed={2600}
        />
    </p>
);

export default BannerTypeWritter;
