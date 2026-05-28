import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: [
    '@fullcalendar/common',
    '@fullcalendar/daygrid',
    '@fullcalendar/react',
    '@fullcalendar/timegrid',
    '@fullcalendar/interaction',
    '@fullcalendar/luxon3',

    '@mui/material', 
    '@emotion/react', 
    '@emotion/styled',
  ],

};

export default nextConfig;
