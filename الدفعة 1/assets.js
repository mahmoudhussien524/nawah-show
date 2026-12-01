/* قايمة الملفات المستخدمة. الموقع ما بيقراش الفولدرات لوحده.
   essential: true يعني العرض ما يبدأش من غيره.
   الملف اللي لسه ناقص سيبه null، وهيتكتب في شاشة التجهيز */
window.NAWAH_ASSETS = {
  brand: {
    logo: 'brand__nawah-logo.svg',
    logoBefore: 'brand__logo-before.jpg',
    logoAfter: 'brand__logo-after.png'
  },

  slides: {
    nawahPosts: [
      'slides__nawah-posts__Nawah-Tuktuk-Online-Branded.jpg',
      'slides__nawah-posts__Nawah-Gold-Vintage.jpg',
      'slides__nawah-posts__C1-slide-1.jpg',
      'slides__nawah-posts__Nawah-Butcher-Shop-New-Type.jpg',
      'slides__nawah-posts__Nawah-Egyptian-Tailgate-Branded.jpg',
      'slides__nawah-posts__P2.jpg'
    ],
    website: 'slides__website.jpg' /* سكرين شوت الموقع (سلايد 12) */
  },

  /* كل عميل: logo، وdesigns وidentity وvideos. w وh عشان نحافظ على النسب */
  clients: {
    "zaytoun": {
      "logo": "clients__zaytoun__logo__dr-zaytoun.jpg",
      "designs": [
        {
          "src": "clients__zaytoun__designs__846101579_122093640693517082_7529390338952645417_n-1-.jpg",
          "w": 928,
          "h": 1000
        },
        {
          "src": "clients__zaytoun__designs__856888916_122106918987517082_8382361170867074554_n.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__zaytoun__designs__-.jpg",
          "w": 1000,
          "h": 1000
        }
      ],
      "videos": [
        {
          "src": "clients__zaytoun__videos__dr_zaytoun_ad-clip.mp4",
          "poster": "clients__zaytoun__videos__dr_zaytoun_ad-clip.jpg",
          "w": 540,
          "h": 960
        },
        {
          "src": "clients__zaytoun__videos__reel-2-clip.mp4",
          "poster": "clients__zaytoun__videos__reel-2-clip.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "atfawy": {
      "logo": "clients__atfawy__logo__atfawy.jpg",
      "identity": [
        {
          "src": "clients__atfawy__logo__ELATFAWY-Logo-Transparent.png",
          "w": 800,
          "h": 800
        }
      ],
      "videos": [
        {
          "src": "clients__atfawy__videos__atfawy-clip.mp4",
          "poster": "clients__atfawy__videos__atfawy-clip.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "mstore": {
      "logo": "clients__mstore__logo__m-store.jpg",
      "designs": [
        {
          "src": "clients__mstore__designs__ChatGPT-Image-Sep-23-2026-11_43_06-PM.jpg",
          "w": 1000,
          "h": 1000
        }
      ],
      "videos": [
        {
          "src": "clients__mstore__videos__mstore-clip1.mp4",
          "poster": "clients__mstore__videos__mstore-clip1.jpg",
          "w": 540,
          "h": 960
        },
        {
          "src": "clients__mstore__videos__mstore-clip2.mp4",
          "poster": "clients__mstore__videos__mstore-clip2.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "minatex": {
      "logo": "clients__minatex__logo__mina-tex.jpg",
      "designs": [
        {
          "src": "clients__minatex__designs__928074118_122127217557318263_8642359285677948954_n.jpg",
          "w": 800,
          "h": 1000
        }
      ],
      "identity": [
        {
          "src": "clients__minatex__identity__Elegant-Navy-and-Gold-Bedding-Logo-1-.jpg",
          "w": 1000,
          "h": 1000
        }
      ],
      "videos": [
        {
          "src": "clients__minatex__videos__minatex-clip1.mp4",
          "poster": "clients__minatex__videos__minatex-clip1.jpg",
          "w": 540,
          "h": 960
        },
        {
          "src": "clients__minatex__videos__minatex-clip2.mp4",
          "poster": "clients__minatex__videos__minatex-clip2.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "zein": {
      "logo": "clients__zein__logo__zein.jpg",
      "designs": [
        {
          "src": "clients__zein__designs__Anker-20W-Charger-Arabic-3.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__zein__designs__Premium-Car-Phone-Holder-Advertisement.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__zein__designs__852.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__zein__designs__809910020_122176380212894420_8864223071553718124_n.jpg",
          "w": 800,
          "h": 1000
        },
        {
          "src": "clients__zein__designs__809940073_122176380362894420_3952325341023730531_n.jpg",
          "w": 800,
          "h": 1000
        },
        {
          "src": "clients__zein__designs__809979337_122176380380894420_5748683683244830887_n.jpg",
          "w": 800,
          "h": 1000
        }
      ],
      "videos": [
        {
          "src": "clients__zein__videos__zein-clip1.mp4",
          "poster": "clients__zein__videos__zein-clip1.jpg",
          "w": 960,
          "h": 540
        }
      ]
    },
    "abayty": {
      "logo": "clients__abayty__logo__abayati.jpg",
      "designs": [
        {
          "src": "clients__abayty__designs__ChatGPT-Image-Sep-15-2026-09_20_11-PM.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__abayty__designs__ChatGPT-Image-Sep-16-2026-02_59_41-AM.jpg",
          "w": 1000,
          "h": 1000
        }
      ],
      "videos": [
        {
          "src": "clients__abayty__videos__abayty-clip1.mp4",
          "poster": "clients__abayty__videos__abayty-clip1.jpg",
          "w": 540,
          "h": 960
        },
        {
          "src": "clients__abayty__videos__abayty-clip2.mp4",
          "poster": "clients__abayty__videos__abayty-clip2.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "lovely-baby": {
      "logo": "clients__lovely-baby__logo__lovely-baby.jpg",
      "designs": [
        {
          "src": "clients__lovely-baby__designs__ChatGPT-Image-Nov-26-2026-11_57_27-AM.jpg",
          "w": 1000,
          "h": 417
        }
      ],
      "identity": [
        {
          "src": "clients__lovely-baby__identity__Lovely-Baby-Facebook-Profile.jpg",
          "w": 1000,
          "h": 1000
        }
      ],
      "videos": [
        {
          "src": "clients__lovely-baby__videos__lovely-baby-clip1.mp4",
          "poster": "clients__lovely-baby__videos__lovely-baby-clip1.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "verdi": {
      "logo": "clients__verdi__logo__verdi.jpg",
      "videos": [
        {
          "src": "clients__verdi__videos__verdi-clip1.mp4",
          "poster": "clients__verdi__videos__verdi-clip1.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "4you": {
      "logo": "clients__4you__logo__4you.jpg",
      "designs": [
        {
          "src": "clients__4you__designs__4you.jpg",
          "w": 1000,
          "h": 381
        }
      ],
      "identity": [
        {
          "src": "clients__4you__identity__Icy-Blue-4YOU-Winter-Emblem.jpg",
          "w": 1000,
          "h": 1000
        }
      ],
      "videos": [
        {
          "src": "clients__4you__videos__4you-clip1.mp4",
          "poster": "clients__4you__videos__4you-clip1.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "balasy": {
      "logo": "clients__balasy__logo__balasi.jpg",
      "designs": [
        {
          "src": "clients__balasy__designs__Automotive-Leaf-Spring-Rack-Advertisement.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__balasy__designs__Four-KYB-shocks-atop-stacked-cartons.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__balasy__designs__Four-box-VSO-steering-rack-display.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__balasy__designs__KYB-Excel-G-shocks-atop-long-red-cartons.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__balasy__designs__Updated-Arabic-automotive-parts-address-banner.jpg",
          "w": 1000,
          "h": 372
        }
      ],
      "identity": [
        {
          "src": "clients__balasy__identity__Glossy-Red-Arabic-Automotive-Logo.jpg",
          "w": 1000,
          "h": 1000
        }
      ]
    },
    "vintage": {
      "logo": "clients__vintage__logo__vintage.jpg",
      "designs": [
        {
          "src": "clients__vintage__designs__818536068_122263334096258630_1187151079184509025_n.jpg",
          "w": 750,
          "h": 1000
        },
        {
          "src": "clients__vintage__designs__857849292_122267304518258630_9060219567865813360_n.jpg",
          "w": 750,
          "h": 1000
        },
        {
          "src": "clients__vintage__designs__863827425_122268825458258630_8721906705356996025_n.jpg",
          "w": 750,
          "h": 1000
        },
        {
          "src": "clients__vintage__designs__915527440_122271603902258630_5578487165270911099_n.jpg",
          "w": 750,
          "h": 1000
        }
      ]
    },
    "ruknova": {
      "logo": "clients__ruknova__logo__ruknova.jpg",
      "designs": [
        {
          "src": "clients__ruknova__designs__863634500_122213260628870866_1014661956872220310_n.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__ruknova__designs__890492843_122213975498870866_809874593334109835_n.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__ruknova__designs__890671885_122214106742870866_867898055785195737_n.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__ruknova__designs__935520339_122218064012870866_2797686490732210870_n.jpg",
          "w": 1000,
          "h": 1000
        },
        {
          "src": "clients__ruknova__designs__786391344_122203899368870866_6169484821337084044_n.jpg",
          "w": 1000,
          "h": 1000
        }
      ]
    },
    "jooo": {
      "logo": "clients__jooo__logo__jooo.jpg",
      "designs": [
        {
          "src": "clients__jooo__designs__847907845_1751914820271443_7227924065458930224_n.jpg",
          "w": 1000,
          "h": 372
        }
      ],
      "videos": [
        {
          "src": "clients__jooo__videos__jooo-clip1.mp4",
          "poster": "clients__jooo__videos__jooo-clip1.jpg",
          "w": 540,
          "h": 960
        }
      ]
    },
    "akwam": {
      "logo": "clients__akwam__logo__akwam.jpg",
      "designs": [
        {
          "src": "clients__akwam__designs__-.jpg",
          "w": 1000,
          "h": 334
        }
      ],
      "identity": [
        {
          "src": "clients__akwam__identity__AG-Akwam-Group-Logo-Badge.jpg",
          "w": 1000,
          "h": 1000
        }
      ]
    },
    "sakhr": {
      "logo": "clients__sakhr__logo__sakhr.jpg",
      "identity": [
        {
          "src": "clients__sakhr__identity__Centered-Sakhr-logo-on-midnight-navy.jpg",
          "w": 1000,
          "h": 380
        },
        {
          "src": "clients__sakhr__identity__Sakhr-Water-Logo-Profile-Picture.jpg",
          "w": 1000,
          "h": 1000
        }
      ]
    },
    "algo": {
      "logo": "clients__algo__logo__algo.jpg"
    }
  },

  /* ملفات لسه ناقصة: بتظهر في شاشة التجهيز بس */
  missing: function () {
    var m = [];
    if (!this.slides.website) m.push('سكرين شوت الموقع · سلايد 12');
    return m;
  },

  /* كل الملفات اللي لازم تتحمّل قبل «جاهز للعرض» */
  preload: function () {
    var C = window.NAWAH_CONFIG, A = window.NAWAH_ASSETS, list = [];
    C.speakerOrder.forEach(function (k) { list.push({ src: C.speakers[k].avatar, kind: 'img', essential: true }); });
    list.push({ src: A.brand.logo, kind: 'img', essential: true });
    list.push({ src: A.brand.logoBefore, kind: 'img' });
    list.push({ src: A.brand.logoAfter, kind: 'img' });
    A.slides.nawahPosts.forEach(function (p) { list.push({ src: p, kind: 'img' }); });
    if (A.slides.website) list.push({ src: A.slides.website, kind: 'img' });
    Object.keys(A.clients).forEach(function (k) {
      var c = A.clients[k];
      if (c.logo) list.push({ src: c.logo, kind: 'img' });
      (c.designs || []).concat(c.identity || []).forEach(function (d) { list.push({ src: d.src || d, kind: 'img' }); });
      (c.videos || []).forEach(function (v) { list.push({ src: v.poster, kind: 'img' }); list.push({ src: v.src, kind: 'video' }); });
    });
    return list;
  }
};
