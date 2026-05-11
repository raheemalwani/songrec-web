import { Music, Headphones, Zap, Heart, Disc, Play, Star, Radio } from 'lucide-react';

export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: string;
  category: string;
  coverUrl: string;
  isTrending?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  icon: any;
}

export const CATEGORIES: Category[] = [
  {
    id: 'classical',
    name: 'Classical',
    description: 'Timeless masterpieces and orchestral wonders.',
    imageUrl: 'https://images.unsplash.com/photo-1507838596016-a94abc95b05d?q=80&w=800&auto=format&fit=crop',
    icon: Music
  },
  {
    id: 'romantic',
    name: 'Romantic',
    description: 'Melodies that speak the language of the heart.',
    imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=800&auto=format&fit=crop',
    icon: Heart
  },
  {
    id: 'rap',
    name: 'Rap',
    description: 'Powerful lyrics and hard-hitting beats.',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop',
    icon: Zap
  },
  {
    id: 'jazz',
    name: 'Jazz',
    description: 'Smooth improvisations and soul-stirring rhythms.',
    imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop',
    icon: Headphones
  },
  {
    id: 'hiphop',
    name: 'HipHop',
    description: 'Urban culture and rhythmic street vibes.',
    imageUrl: 'https://images.unsplash.com/photo-1502773860571-211a597d6e4b?q=80&w=800&auto=format&fit=crop',
    icon: Disc
  },
  {
    id: 'sad',
    name: 'Sad',
    description: 'Emotional tunes for when the clouds gather.',
    imageUrl: 'https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?q=80&w=800&auto=format&fit=crop',
    icon: Radio
  },
  {
    id: 'bollywood',
    name: 'Bollywood',
    description: 'The vibrant heart of Indian cinema and music.',
    imageUrl: 'https://images.unsplash.com/photo-1514525253361-bee8a1874281?q=80&w=800&auto=format&fit=crop',
    icon: Star
  }
];

export const SONGS: Song[] = [
  // Classical
  { id: 'c1', title: 'Symphony No. 5', artist: 'Beethoven', duration: '7:15', category: 'classical', coverUrl: 'https://images.unsplash.com/photo-1507838596016-a94abc95b05d?q=80&w=400&auto=format&fit=crop' },
  { id: 'c2', title: 'Moonlight Sonata', artist: 'Beethoven', duration: '5:40', category: 'classical', coverUrl: 'https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?q=80&w=400&auto=format&fit=crop' },
  { id: 'c3', title: 'Canon in D', artist: 'Pachelbel', duration: '4:50', category: 'classical', coverUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=400&auto=format&fit=crop' },
  
  // Romantic
  { id: 'r1', title: 'Perfect', artist: 'Ed Sheeran', duration: '4:23', category: 'romantic', coverUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=400&auto=format&fit=crop', isTrending: true },
  { id: 'r2', title: 'Until I Found You', artist: 'Stephen Sanchez', duration: '2:57', category: 'romantic', coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400&auto=format&fit=crop' },
  { id: 'r3', title: 'All of Me', artist: 'John Legend', duration: '4:30', category: 'romantic', coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=400&auto=format&fit=crop' },

  // Rap
  { id: 'ra1', title: 'God’s Plan', artist: 'Drake', duration: '3:18', category: 'rap', coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=400&auto=format&fit=crop', isTrending: true },
  { id: 'ra2', title: 'Lose Yourself', artist: 'Eminem', duration: '5:26', category: 'rap', coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400&auto=format&fit=crop' },
  { id: 'ra3', title: 'HUMBLE', artist: 'Kendrick Lamar', duration: '2:57', category: 'rap', coverUrl: 'https://images.unsplash.com/photo-1502773860571-211a597d6e4b?q=80&w=400&auto=format&fit=crop' },

  // Jazz
  { id: 'j1', title: 'Fly Me to the Moon', artist: 'Frank Sinatra', duration: '2:27', category: 'jazz', coverUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=400&auto=format&fit=crop' },
  { id: 'j2', title: 'Autumn Leaves', artist: 'Nat King Cole', duration: '2:40', category: 'jazz', coverUrl: 'https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?q=80&w=400&auto=format&fit=crop' },
  { id: 'j3', title: 'Blue in Green', artist: 'Miles Davis', duration: '5:37', category: 'jazz', coverUrl: 'https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?q=80&w=400&auto=format&fit=crop' },

  // HipHop
  { id: 'h1', title: 'Sicko Mode', artist: 'Travis Scott', duration: '5:12', category: 'hiphop', coverUrl: 'https://images.unsplash.com/photo-1502773860571-211a597d6e4b?q=80&w=400&auto=format&fit=crop', isTrending: true },
  { id: 'h2', title: 'Industry Baby', artist: 'Lil Nas X', duration: '3:32', category: 'hiphop', coverUrl: 'https://images.unsplash.com/photo-1514525253361-bee8a1874281?q=80&w=400&auto=format&fit=crop' },
  { id: 'h3', title: 'Rockstar', artist: 'Post Malone', duration: '3:38', category: 'hiphop', coverUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=400&auto=format&fit=crop' },

  // Sad
  { id: 's1', title: 'Let Her Go', artist: 'Passenger', duration: '4:12', category: 'sad', coverUrl: 'https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?q=80&w=400&auto=format&fit=crop' },
  { id: 's2', title: 'Someone You Loved', artist: 'Lewis Capaldi', duration: '3:02', category: 'sad', coverUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=400&auto=format&fit=crop' },
  { id: 's3', title: 'Arcade', artist: 'Duncan Laurence', duration: '3:03', category: 'sad', coverUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400&auto=format&fit=crop' },

  // Bollywood
  { id: 'b1', title: 'Kesariya', artist: 'Arijit Singh', duration: '4:28', category: 'bollywood', coverUrl: 'https://images.unsplash.com/photo-1514525253361-bee8a1874281?q=80&w=400&auto=format&fit=crop', isTrending: true },
  { id: 'b2', title: 'Tum Hi Ho', artist: 'Arijit Singh', duration: '4:22', category: 'bollywood', coverUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=400&auto=format&fit=crop' },
  { id: 'b3', title: 'Channa Mereya', artist: 'Arijit Singh', duration: '4:49', category: 'bollywood', coverUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=400&auto=format&fit=crop' },
];
