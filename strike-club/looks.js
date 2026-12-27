/* Match each 3D model to its illustrated player card. The rows follow the
   portrait sheets. Each entry gives a haircut, hair colour, skin tone and,
   for players with a full beard, a final 1. Custom looks override these. */
(()=>{
'use strict';
const portraits=[
 // Original squad, 0–35
 'sweep:835734:d89f80 curls:241815:ce8b6a crop:1b1415:734330 buzz:482c20:e0a789 curls:191414:c58967:1 sweep:171415:d6a388',
 'crop:bcbebf:c28560 curls:3f281d:dd9e7b braids:1a1414:73402f fade:221815:cc8968 sweep:ad875f:e2a588 fade:37241d:b47958',
 'waves:301f18:ce946f sweep:181616:d7a17b sweep:72492f:d89674:1 curls:191414:74402e crop:1e1716:c78866:1 curls:744e38:e1a482',
 'fade:191414:ba7554:1 waves:bc9057:e2a980 curls:2b1d15:b97754 buzz:583929:d99a7e bun:171415:b87952 braids:87613e:733e2b',
 'curls:4a3024:d9997b:1 buzz:191414:673822 curls:1f1513:b97751:1 waves:5b3823:da9d79 crop:171415:d79a72 waves:3e2419:cd8e6b:1',
 'crop:d3c0a6:d9a27b curls:452c22:d29972:1 fade:191414:6f3e2b sweep:1a1514:ba7957 curls:221715:bd805c waves:bd915f:e4a884',
 // Sheet 1, 36–71
 'curls:251916:d39473:1 crop:181414:673726 sweep:c39a64:dfa780 fade:171414:cf906a:1 sweep:161415:dfa782 buzz:422d22:d9a080',
 'braids:251916:74432f sweep:1b1514:c98863 curls:60402e:e5ad8c buzz:1a1514:723e2c waves:432b1f:d8a17f curls:191414:c8865e:1',
 'buzz:191414:d59a74 sweep:805938:dfa480 crop:171415:673926 crop:231915:ce8e68 curls:c39b6a:e2aa86:1 sweep:1a1514:c48159:1',
 'waves:2c1f19:daa481 fade:cab485:6c3c29 waves:241815:cd8f6a:1 sweep:171415:dca17a braids:1a1514:b87a53 crop:573a2a:dda27f:1',
 'curls:1f1714:ca8b65:1 fade:221816:d89777 buzz:191414:76442f:1 waves:38231a:d99d78 crop:191414:8c5135 sweep:ae8657:e3a887',
 'waves:1b1414:d4926c buzz:191414:74412e:1 curls:4d3121:e0a47d crop:1b1514:c1805c crop:35241c:dba080 crop:191414:70412d',
 // Sheet 2, 72–107
 'waves:281a15:cf916b crop:181414:73402b waves:b18250:dda17d sweep:181414:d39a72 fade:191414:b97650 buzz:443026:d19a74:1',
 'curls:181414:6b3c2a curls:221715:c78962:1 fade:181414:c88b65 waves:553724:d79872 fade:191414:75402d curls:c29a61:e2aa81',
 'bun:191414:c17f56 braids:977047:74402b waves:281b16:d8a17b:1 crop:1d1715:be8058:1 buzz:1a1515:d59a73 curls:32201b:80462e',
 'waves:674733:e2a884 fade:241915:c68b63:1 fade:191414:80482e bun:c6a26c:dfaa86 crop:1d1614:b97c54 curls:241815:c98965:1',
 'waves:181414:d69e76 braids:191414:75412c crop:2a1b16:cd906a curls:191414:74412f:1 curls:68452f:dca782 crop:191414:c27e54:1',
 'fade:171414:c8885f waves:4a3021:ce8f69:1 braids:221614:855037 curls:231915:c98860 crop:1a1514:78442e sweep:936237:db9d77',
 // Sheet 3, 108–143
 'waves:352218:d79975 crop:191414:673523 curls:1b1514:cc8b64:1 sweep:191414:d89e78 curls:95623a:dfa17c fade:191414:bc7851',
 'braids:211515:673826 waves:372319:c98c65 waves:b99165:dda280 buzz:191414:693929 curls:211714:cb8962 buzz:171414:da9e75',
 'sweep:1b1514:cb8960:1 crop:191414:73412c waves:211614:d39870 crop:30211a:dba17e curls:7a5533:bb7856 curls:211714:c88660:1',
 'buzz:533627:dda17f:1 braids:1c1414:79422e waves:241715:c78761 crop:c6bea4:cb8c63 crop:191414:6b3a28 waves:583a28:d79e7b',
 'sweep:191414:c7855e:1 sweep:181414:dca37c curls:191414:784531:1 curls:583826:dfa27d fade:191414:ba7752 fade:191414:79432d',
 'waves:342117:d28e69 buzz:191414:703e2c sweep:b17b44:dfa581:1 curls:281a15:cc8864:1 braids:191414:7a4630 crop:1a1515:da9f79',
 // Legends, 144–149
 'braids:1a1514:784126 crop:afb2b9:d4976c curls:281a15:c78559 crop:231614:c8845d:1 buzz:191414:774226 sweep:b18757:df9f78'
];
portraits.join(' ').split(' ').forEach((spec,id)=>{
 const [hairStyle,hair,skin,beard]=spec.split(':');
 if(pool[id])Object.assign(pool[id],{hairStyle,hair:'#'+hair,skin:'#'+skin,beard:!!beard});
});
})();
