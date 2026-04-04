import localFont from 'next/font/local';

export const RMFont = localFont({
  src: [
    {
      path: '../../public/fonts/get_schwifty.ttf',
    },
  ],
  variable: '--rm-font',
});
