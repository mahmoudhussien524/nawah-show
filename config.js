/* الألوان والأماكن والفيديوهات اللي بالصوت */
window.NAWAH_CONFIG = {
  stage: { w: 1920, h: 1080 },

  speakers: {
    mahmoud: { name: 'محمود حسين', part: 'المقدمة والعملاء', color: '#19B76B', avatar: 'avatars__mahmoud.png', tone: 392, symbols: 'seeds' },
    asmaa:   { name: 'أسماء الزنقلي', part: 'السوق والمنافسين', color: '#0A84FF', avatar: 'avatars__asmaa.png', tone: 440, symbols: 'map' },
    mazen:   { name: 'مازن أبو الريش', part: 'الجمهور والاستراتيجية', color: '#8B5CF6', avatar: 'avatars__mazen.png', tone: 330, symbols: 'funnel' },
    hamdy:   { name: 'حمدي علي', part: 'المحتوى والهوية والـ AI', color: '#FF9500', avatar: 'avatars__hamdy.png', tone: 349, symbols: 'design' },
    yasmin:  { name: 'ياسمين عمر', part: 'النتايج و الميزانية', color: '#1BA6BD', avatar: 'avatars__yasmin.png', tone: 494, symbols: 'likes' },
    aya:     { name: 'آية حضيري', part: 'الإعلانات والموقع', color: '#FF2D78', avatar: 'avatars__aya.png', tone: 523, symbols: 'ads' }
  },
  speakerOrder: ['mahmoud', 'asmaa', 'mazen', 'hamdy', 'yasmin', 'aya'],

  /* أماكن الأفاتار وقت الشرح، على مساحة 1920×1080 (نقطة فوق شمال الأفاتار) */
  avatarSize: 150,
  spots: {
    TL: { x: 96,  y: 84 },
    ML: { x: 96,  y: 465 },
    BL: { x: 96,  y: 846 },
    BC: { x: 885, y: 870 },
    BR: { x: 1674, y: 846 }
  },

  /* فيديو أو اتنين بالكتير يشتغلوا بالصوت مع زرار V
     scene: رقم السلايد، src: الملف بالصوت */
  soundVideos: [
    { scene: 19, src: 'clients__zaytoun__videos__dr_zaytoun_ad-sound.mp4' }
  ]
};
