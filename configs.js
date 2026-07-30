// ═══════════════════════════════════════
// ConfigShop VPN - Free Configs
// ═══════════════════════════════════════

const FREE_CONFIGS = {
    "DE": {
        name: "آلمان",
        flag: "🇩🇪",
        configs: [{
            name: "آلمان VLESS",
            value: `vless://6680846a-8a57-4dfd-9a0e-63209cfc8535@support.zoom.us:443?path=%2Fsg-amz&security=tls&encryption=none&insecure=0&host=support.zoom.us.yxls.eu.cc&fp=chrome&type=ws&allowInsecure=0&sni=support.zoom.us.yxls.eu.cc#Germany`
        }]
    },
    "FR": {
        name: "فرانسه",
        flag: "🇫🇷",
        configs: [{
            name: "فرانسه VLESS",
            value: `vless://a1750ade-801f-4e3e-a5d2-de825771205d@151.80.147.30:443?security=reality&encryption=none&pbk=Ij3Iz1jqht6zLOy9uI0iusTy4n1oIr7gpgTwRTtA8kY&headerType=none&fp=chrome&type=tcp&flow=xtls-rprx-vision&sni=speedtest.net&sid=42b395462da31c0e#France`
        }]
    },
    "NL": {
        name: "هلند",
        flag: "🇳🇱",
        configs: [{
            name: "هلند VLESS",
            value: `vless://ca9c28c1-b6eb-6a63-420d-26e3b9b92288@arg-production-abb8.up.railway.app:443?path=%2Fws%2Fca9c28c1-b6eb-6a63-420d-26e3b9b92288&security=tls&alpn=http%2F1.1&encryption=none&insecure=0&host=arg-production-abb8.up.railway.app&fp=chrome&type=ws&allowInsecure=0&sni=arg-production-abb8.up.railway.app#Netherlands`
        }]
    },
    "NO": {
        name: "نروژ",
        flag: "🇳🇴",
        configs: [{
            name: "نروژ VLESS",
            value: `vless://8ad6f598-cd8d-4fca-848e-05fc9be15ff3@love.ns.cloudflare.com:443?path=%2Fsea&security=tls&encryption=none&insecure=0&host=deicl.redstone-vex.sbs&fp=chrome&type=ws&allowInsecure=0&sni=deicl.redstone-vex.sbs#Norway`
        }]
    },
    "DK": {
        name: "دانمارک",
        flag: "🇩🇰",
        configs: [{
            name: "دانمارک VLESS",
            value: `vless://a18f7c2d-9e45-4b8a-af3c-1d5e7f9c8b2a@83.168.71.216:443?security=reality&encryption=none&pbk=8h8t5eBWL9oERK7xWHQLFJE5j6sZdgNDQAs3EGnNbho&headerType=none&fp=chrome&type=tcp&sni=ads.x5.ru&sid=2f49bccf11150ef2#Denmark`
        }]
    },
    "FI": {
        name: "فنلاند",
        flag: "🇫🇮",
        configs: [{
            name: "فنلاند VLESS",
            value: `vless://e54502de-0df4-416c-8da1-968a415afa42@Fr-sere.jorzel.ir:19302?mode=auto&path=%2Fpath&security=reality&encryption=none&extra=%7B%22scMaxEachPostBytes%22%3A%2B1000000%2C%22scMaxConcurrentPosts%22%3A%2B100%2C%22scMinPostsIntervalMs%22%3A%2B30%2C%22xPaddingBytes%22%3A%2B%22100-1000%22%2C%22noGRPCHeader%22%3A%2Bfalse%7D&pbk=yr3q-vsj5zsbIOSDFaYlKNhGc-C4P2GrnpljVeaAblE&host=hostname&fp=chrome&type=xhttp&sni=www.yahoo.com&sid=86b5b1f40a5893e1#Finland`
        }]
    },
    "ES": {
        name: "اسپانیا",
        flag: "🇪🇸",
        configs: [{
            name: "اسپانیا VLESS",
            value: `vless://9c9fe5fa-6984-467b-a933-4c147886b9b9@wng.legendcr.ir:440?security=reality&encryption=none&pbk=iLVvvJXzlbyq94w1V94GHzb_gwWyjKLRZNwbDgat2Fo&headerType=none&fp=chrome&spx=%2FXFhRZOQUKIVIXp3&type=tcp&sni=www.yahoo.com&sid=8cf90532de323c#Spain`
        }]
    },
    "IT": {
        name: "ایتالیا",
        flag: "🇮🇹",
        configs: [{
            name: "ایتالیا VLESS",
            value: `vless://18167dd6-2c24-4f6b-a416-64bac693127a@194.55.239.155:9443?security=reality&encryption=none&pbk=JlV0EIbJqWvCUEgDPULH3VZZ9zzBTufAfXErlddMG2s&headerType=none&fp=firefox&type=tcp&flow=xtls-rprx-vision&sni=max.ru&sid=e75f556eef8f096f#Italy`
        }]
    },
    "PT": {
        name: "پرتغال",
        flag: "🇵🇹",
        configs: [{
            name: "پرتغال VLESS",
            value: `vless://eeb6823c-b926-4ea2-866a-5542edd26e59@45.130.125.207:8443?path=%2F&security=tls&encryption=none&insecure=0&host=t1s1.rittbo.kdns.fr&fp=chrome&type=ws&allowInsecure=0&sni=t1s1.rittbo.kdns.fr#Portugal`
        }]
    },
    "CH": {
        name: "سوئیس",
        flag: "🇨🇭",
        configs: [{
            name: "سوئیس VLESS",
            value: `vless://a18f7c2d-9e45-4b8a-af3c-1d5e7f9c8b2a@83.168.71.216:443?security=reality&encryption=none&pbk=8h8t5eBWL9oERK7xWHQLFJE5j6sZdgNDQAs3EGnNbho&headerType=none&fp=chrome&type=tcp&sni=ads.x5.ru&sid=2f49bccf11150ef2#Switzerland`
        }]
    },
    "AT": {
        name: "اتریش",
        flag: "🇦🇹",
        configs: [{
            name: "اتریش VLESS",
            value: `vless://18167dd6-2c24-4f6b-a416-64bac693127a@104.143.0.254:443?mode=gun&security=reality&encryption=none&pbk=fvpPs49YdpPvrAr3xyminj-wzGaRnB7CRVfYDalewkY&fp=chrome&type=grpc&serviceName=ebl&sni=optim.tildacdn.pub&sid=db78dafb7cd886fb#Austria`
        }]
    },
    "BE": {
        name: "بلژیک",
        flag: "🇧🇪",
        configs: [{
            name: "بلژیک VLESS",
            value: `vless://7e544a9d-7667-413b-bbb0-b3bb1aac6d77@45.130.125.207:443?path=%2Frsedgws&security=tls&encryption=none&insecure=0&host=shegeftihaaa.net&fp=chrome&type=ws&allowInsecure=0&sni=shegeftihaaa.net#Belgium`
        }]
    },
    "PL": {
        name: "لهستان",
        flag: "🇵🇱",
        configs: [{
            name: "لهستان VLESS",
            value: `vless://18167dd6-2c24-4f6b-a416-64bac693127a@83.168.88.40:443?mode=gun&security=reality&encryption=none&pbk=unNROkbh95ZZNHzG2RIkgrFftOLldNH0ccmtW63CziE&fp=chrome&type=grpc&serviceName=ebl&sni=optim.tildacdn.pub#Poland`
        }]
    },
    "HR": {
        name: "کرواسی",
        flag: "🇭🇷",
        configs: [{
            name: "کرواسی VLESS",
            value: `vless://34cedc35-a520-4a8f-8cb6-d9afba04751b@104.27.82.154:8880?path=%2Fpyip%3DProxyIP.US.CMLiussss.net&security=none&encryption=none&host=ancient-tooth-af89.500-ba0.workers.dev&type=ws#Croatia`
        }]
    },
    "RU": {
        name: "روسیه",
        flag: "🇷🇺",
        configs: [{
            name: "روسیه VLESS",
            value: `vless://3ef170be-05d0-479c-9753-aa2f860964ea@147.45.39.93:443?security=reality&encryption=none&pbk=C1hW1bTA9WOacIK-fHHg-HLkDZ3FY7FhEhAyldMSUEA&headerType=none&type=tcp&flow=xtls-rprx-vision&sni=cloudflare.com&sid=a1b2c3d4e5f6#Russia`
        }]
    },
    "TR": {
        name: "ترکیه",
        flag: "🇹🇷",
        configs: [{
            name: "ترکیه VLESS",
            value: `vless://ae46c4dc-ece2-4bfe-b9cc-8d41e4decd62@dl.filmghamghin.ir:46312?security=reality&encryption=none&pbk=EjnLYSBVNZmFIjAaHaKRVVE5g2dMw3oZZm4-EXg68iw&headerType=none&fp=edge&type=tcp&sni=play.google.com&sid=7dd2c942d3cc33ce#Turkey`
        }]
    },
    "AE": {
        name: "امارات",
        flag: "🇦🇪",
        configs: [{
            name: "امارات VLESS",
            value: `vless://e044297a-304f-40a9-a9fb-d17b744fa781@Melinet1.temas-arvhA.iR:44444?security=reality&encryption=none&pbk=79ji8OAmCVQTKcJmvf-iqZypOSKwuTD_sbatB4RHXXM&host=play.google.coM.&headerType=none&fp=chrome&type=tcp&sni=yahoo.com.&sid=f37329647c9a1886#UAE`
        }]
    },
    "KR": {
        name: "کره جنوبی",
        flag: "🇰🇷",
        configs: [{
            name: "کره جنوبی VLESS",
            value: `vless://7c8b2bf9-9e56-0929-f2d2-dba9a6ff4aaf@tel-timazadiiiii-85.up.railway.app:443?mode=stream-up&path=%2Fxhttp-siz10%2Fstream-up%2F7c8b2bf9-9e56-0929-f2d2-dba9a6ff4aaf&security=tls&alpn=h2%2Chttp%2F1.1&encryption=none&insecure=0&host=tel-timazadiiiii-85.up.railway.app&fp=chrome&type=xhttp&allowInsecure=0&sni=tel-timazadiiiii-85.up.railway.app#South Korea`
        }]
    }
};

// Export for use
if (typeof module !== 'undefined') {
    module.exports = FREE_CONFIGS;
}
