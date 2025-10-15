import React from 'react';
import { headers } from 'next/headers';
import DeviceDetector from 'device-detector-js';
import Social from '../components/Social';
import AccountPageComponent from './[slug]';

export { generateMetadata } from './generateMetadata';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const AccountPage = async () => {
    const headersList = headers();
    const userAgent = headersList.get('user-agent')?.toLowerCase() || '';

    const deviceDetector = new DeviceDetector();
    const device = deviceDetector.parse(userAgent);

    const isFacebookBot = userAgent.includes('facebookexternalhit') || userAgent.includes('facebot');
    const isInstagramBot = userAgent.includes('instagram');
    const isTelegramBot = userAgent.includes('telegrambot');

    const isAllowedBot = isFacebookBot || isInstagramBot || isTelegramBot;

    if (device.bot && !isAllowedBot) {
        return <Social />;
    }

    return <AccountPageComponent />;
};

export default AccountPage;
