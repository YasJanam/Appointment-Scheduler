import type { NextConfig } from "next";
//const path = require('path');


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

  
  /*turbopack: {
    root:  path.resolve('./'),
  },*/
  

};



export default nextConfig;
