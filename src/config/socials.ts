/**
 * Social Media Links Configuration
 * Update the URLs below with your actual social media profiles
 */

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
  x: string;
  y: string;
  width: string;
  height: string;
}

export const socialLinks: SocialLink[] = [
  {
    name: 'Gmail',
    icon: '/icons/gmail.png',
    url: 'mailto:your.email@gmail.com', // Update with your email
    x: '6',
    y: '16',
    width: '8',
    height: '8'
  },
  {
    name: 'Twitter/X',
    icon: '/icons/x.png',
    url: 'https://twitter.com/yourusername', // Update with your Twitter/X profile
    x: '176',
    y: '6',
    width: '8',
    height: '8'
  },
  {
    name: 'GitHub',
    icon: '/icons/github.png',
    url: 'https://github.com/Teertha0000', // Update with your GitHub profile
    x: '126',
    y: '16',
    width: '8',
    height: '8'
  },
  {
    name: 'Threads',
    icon: '/icons/threads.png',
    url: 'https://threads.net/@yourusername', // Update with your Threads profile
    x: '166',
    y: '76',
    width: '8',
    height: '8'
  },
  {
    name: 'Discord',
    icon: '/icons/discord.png',
    url: 'https://discord.com/users/youruserid', // Update with your Discord profile
    x: '131',
    y: '61',
    width: '8',
    height: '8'
  },
  {
    name: 'Instagram',
    icon: '/icons/instagram.png',
    url: 'https://instagram.com/yourusername', // Update with your Instagram profile
    x: '90.8',
    y: '91',
    width: '8',
    height: '8'
  },
  {
    name: 'Facebook',
    icon: '/icons/facebook.png',
    url: 'https://facebook.com/yourusername', // Update with your Facebook profile
    x: '84',
    y: '84',
    width: '8',
    height: '8'
  },
  {
    name: 'LinkedIn',
    icon: '/icons/linkdin.png',
    url: 'https://linkedin.com/in/yourusername', // Update with your LinkedIn profile
    x: '26',
    y: '26',
    width: '8',
    height: '8'
  }
];
