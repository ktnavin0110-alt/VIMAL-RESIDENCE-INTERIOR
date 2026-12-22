var APP_DATA = {
  "scenes": [
    {
      "id": "0-formal-living",
      "name": "FORMAL LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.39608740266808,
          "pitch": -0.01500554671895138,
          "rotation": 1.5707963267948966,
          "target": "2-dining"
        },
        {
          "yaw": -2.636586496337923,
          "pitch": 0.1562775142809798,
          "rotation": 0,
          "target": "1-family-living"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.057180808381636,
          "pitch": 0.05489339977846441,
          "title": "ENTRANCE DOOR",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "1-family-living",
      "name": "FAMILY LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.488775886084376,
          "pitch": 0.10083451487637163,
          "rotation": 0,
          "target": "0-formal-living"
        },
        {
          "yaw": -3.0827738851333137,
          "pitch": 0.14917800739237208,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": -1.9758151377854745,
          "pitch": 0.2739920724896212,
          "rotation": 0.7853981633974483,
          "target": "4-internal-courtyard"
        },
        {
          "yaw": -2.131739469078342,
          "pitch": -0.1580946297783079,
          "rotation": 13.351768777756625,
          "target": "12-upperliving"
        },
        {
          "yaw": 2.8047174262708037,
          "pitch": 0.07609925090482861,
          "rotation": 4.71238898038469,
          "target": "6-courtyard"
        },
        {
          "yaw": -0.7205159415280491,
          "pitch": 0.18541125301408456,
          "rotation": 0,
          "target": "9-kidsbedroom"
        },
        {
          "yaw": -2.530086852708866,
          "pitch": 0.06058039087298006,
          "rotation": 1.5707963267948966,
          "target": "5-passage"
        },
        {
          "yaw": -2.7253228563457235,
          "pitch": 0.12029567057874146,
          "rotation": 1.5707963267948966,
          "target": "11-parents-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-dining",
      "name": "DINING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.7817337012631453,
          "pitch": 0.1646740528729449,
          "rotation": 0,
          "target": "12-upperliving"
        },
        {
          "yaw": -0.31731720797775154,
          "pitch": 0.10305968303392454,
          "rotation": 0,
          "target": "3-wash"
        },
        {
          "yaw": 0.8835349087938464,
          "pitch": 0.22676268310775605,
          "rotation": 0,
          "target": "11-parents-bedroom"
        },
        {
          "yaw": 1.4352788154384193,
          "pitch": 0.17452335857421097,
          "rotation": 0,
          "target": "5-passage"
        },
        {
          "yaw": 3.076752084904995,
          "pitch": 0.1561320915861657,
          "rotation": 0,
          "target": "1-family-living"
        },
        {
          "yaw": 2.462638358339392,
          "pitch": 0.10155567303067414,
          "rotation": 4.71238898038469,
          "target": "0-formal-living"
        },
        {
          "yaw": 2.076417725799386,
          "pitch": 0.10789473536965843,
          "rotation": 4.71238898038469,
          "target": "4-internal-courtyard"
        },
        {
          "yaw": -0.9932283131910911,
          "pitch": -0.07907473674258902,
          "rotation": 0,
          "target": "6-courtyard"
        },
        {
          "yaw": 2.725245090421816,
          "pitch": 0.10733008766893803,
          "rotation": 0,
          "target": "9-kidsbedroom"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.48049711365975156,
          "pitch": 0.18468989985073136,
          "title": "C.TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "3-wash",
      "name": "WASH",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.04626040220290406,
        "pitch": 0,
        "fov": 0.7418235232202172
      },
      "linkHotspots": [
        {
          "yaw": 1.07273166010377,
          "pitch": 0.027290033764508337,
          "rotation": 0,
          "target": "11-parents-bedroom"
        },
        {
          "yaw": 2.96904769496763,
          "pitch": 0.1621137438908704,
          "rotation": 0,
          "target": "1-family-living"
        },
        {
          "yaw": 1.511817424458541,
          "pitch": 0.024674699049308302,
          "rotation": 0,
          "target": "5-passage"
        },
        {
          "yaw": 1.7827749803009922,
          "pitch": 0.010873750987423492,
          "rotation": 0,
          "target": "12-upperliving"
        },
        {
          "yaw": 2.3805039742906517,
          "pitch": 0.037340238806820025,
          "rotation": 4.71238898038469,
          "target": "0-formal-living"
        },
        {
          "yaw": 2.085394694307274,
          "pitch": 0.07741564638335952,
          "rotation": 4.71238898038469,
          "target": "4-internal-courtyard"
        },
        {
          "yaw": -0.6307337564922015,
          "pitch": 0.036568128230740626,
          "rotation": 4.71238898038469,
          "target": "6-courtyard"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.22723829939279483,
          "pitch": 0.02084588186453651,
          "title": "C.TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "4-internal-courtyard",
      "name": "INTERNAL COURTYARD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.10887879616916152,
          "pitch": 0.08881218400421353,
          "rotation": 0,
          "target": "1-family-living"
        },
        {
          "yaw": 0.37931647351932085,
          "pitch": -0.03946804330836429,
          "rotation": 1.5707963267948966,
          "target": "2-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-passage",
      "name": "PASSAGE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.1695803186541287,
          "pitch": 0.025355828117715973,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": -0.28584490224756465,
          "pitch": 0.03434918498341233,
          "rotation": 4.71238898038469,
          "target": "1-family-living"
        },
        {
          "yaw": -3.139008270460092,
          "pitch": 0.046561132195623856,
          "rotation": 0,
          "target": "7-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-courtyard",
      "name": "courtyard",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.7403443675919643,
          "pitch": -0.0829156023965858,
          "rotation": 0,
          "target": "2-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-kitchen",
      "name": "KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.2378649683735485,
          "pitch": 0.11056728053413245,
          "rotation": 0,
          "target": "5-passage"
        },
        {
          "yaw": 2.2290862114776386,
          "pitch": 0.07117195185647063,
          "rotation": 4.71238898038469,
          "target": "8-workarea"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-workarea",
      "name": "WORKAREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5569879746629738,
          "pitch": 0.132584057296393,
          "rotation": 0,
          "target": "7-kitchen"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.5776656984864168,
          "pitch": 0.19474801355760896,
          "title": "EXIT DOOR",
          "text": "<br>"
        },
        {
          "yaw": 0.8689767610312309,
          "pitch": 0.08776457185356712,
          "title": "TOWARDS MAIDS ROOM",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "9-kidsbedroom",
      "name": "KIDSBEDROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.3494466174366764,
          "pitch": 0.10892368850752732,
          "rotation": 0,
          "target": "10-kids-bedroom-dressing"
        },
        {
          "yaw": 1.9368499362181337,
          "pitch": 0.05750097438564694,
          "rotation": 0,
          "target": "1-family-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-kids-bedroom-dressing",
      "name": "KIDS BEDROOM DRESSING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.4291620072113673,
          "pitch": 0.07520053726503662,
          "rotation": 0,
          "target": "9-kidsbedroom"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.6604927958395024,
          "pitch": 0.13817159488934827,
          "title": "TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "11-parents-bedroom",
      "name": "PARENTS BEDROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.1616752842224347,
          "pitch": 0.058624294016617284,
          "rotation": 0,
          "target": "2-dining"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.0073328537435913,
          "pitch": 0.09710223882190405,
          "title": "TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "12-upperliving",
      "name": "UPPERLIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9573563444004645,
          "pitch": 0.07622480941980925,
          "rotation": 0.7853981633974483,
          "target": "14-masterbedroom"
        },
        {
          "yaw": 0.1809301003613939,
          "pitch": 0.05593799406013389,
          "rotation": 0,
          "target": "16-multipurpose-room"
        },
        {
          "yaw": -0.9190367194148514,
          "pitch": 0.09286038761912607,
          "rotation": 0,
          "target": "13-guest-bedroom"
        },
        {
          "yaw": -0.17293201121974278,
          "pitch": 0.15740731370233796,
          "rotation": 3.9269908169872414,
          "target": "2-dining"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.6876593189005291,
          "pitch": 0.04618923490931337,
          "title": "TOWARDS OPEN TERRACE",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "13-guest-bedroom",
      "name": "GUEST BEDROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.8386970387132813,
          "pitch": 0.17585633390893562,
          "rotation": 0,
          "target": "12-upperliving"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 2.839786400122911,
          "pitch": 0.26576643028003843,
          "title": "TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "14-masterbedroom",
      "name": "MASTERBEDROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.673485017392279,
          "pitch": 0.18616033605565185,
          "rotation": 0,
          "target": "15-masterbedroom-dressing"
        },
        {
          "yaw": -0.9848109401836922,
          "pitch": 0.1866793042372734,
          "rotation": 0,
          "target": "12-upperliving"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-masterbedroom-dressing",
      "name": "MASTERBEDROOM DRESSING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.705420363504583,
          "pitch": 0.060885978808119745,
          "rotation": 0,
          "target": "14-masterbedroom"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.8351462193393537,
          "pitch": 0.34171490247452496,
          "title": "TOILET",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "16-multipurpose-room",
      "name": "MULTIPURPOSE ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6311691529582575,
          "pitch": 0.1450200799487611,
          "rotation": 0,
          "target": "12-upperliving"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -1.309998082583606,
          "pitch": 0.24384906722003308,
          "title": "TOWARDS BALCONY",
          "text": "<br>"
        }
      ]
    }
  ],
  "name": "VIMAL RESIDENCE INTERIOR 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
